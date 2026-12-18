import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { validateJsonSchemaValue } from '@deepseek-ai/dsh-tools'
import { openLens, startGuide } from '../desktop.js'
import { registerTools } from '../index.js'

function context() {
  const disposers = []
  return {
    effect(make) { disposers.push(make()) },
    dispose() { for (const fn of disposers.splice(0)) fn() },
  }
}

function setup() {
  const tools = new Map()
  const ctx = { ...context(), tools: { register(tool) { tools.set(tool.name, tool) } } }
  const panels = []
  const sent = []
  const desktop = {
    async openLens(data) {
      const panel = { ...data, done: [], close() { this.closed = true } }
      panels.push(panel)
      return panel
    },
    async confirmGuide() { return false },
    async startGuide(step) { sent.push(step); return 42 },
  }
  registerTools(ctx, desktop)
  function session() {
    const agent = { ctx: context() }
    return {
      dispose: agent.ctx.dispose,
      async call(name, args = {}) {
        const tool = tools.get('opendive_' + name)
        const result = await tool.execute(args, { agent, signal: new AbortController().signal })
        assert.deepEqual(validateJsonSchemaValue(tool.output.schema, result, ''), [])
        assert.equal(tool.output.render(args, result)[0].type, 'text')
        return result
      },
    }
  }
  return { ctx, desktop, session, panels, sent }
}

const sample = { title: '演示', items: ['准备一张图', '标出重点', '加图注', '核对导出文件'] }

test('resume after two checkmarks, isolate conversations and close on disposal', async () => {
  const { session, panels, ctx } = setup()
  const a = session()
  const b = session()
  await a.call('checklist', sample)
  panels[0].done = [0, 1]
  const todo = (await a.call('progress')).steps.filter(s => !s.done)
  assert.deepEqual(todo.map(s => s.text), sample.items.slice(2))
  assert.equal((await b.call('progress')).open, false)
  await b.call('checklist', { title: 'Other', items: ['Test'] })
  await a.call('checklist', sample)
  assert.equal(panels[0].closed, true)
  assert.equal((await b.call('progress')).title, 'Other')
  a.dispose()
  assert.equal(panels[2].closed, true)
  ctx.dispose()
  assert.equal(panels[1].closed, true)
})

test('bad checklist input and guide cancellation leave the existing panel intact', async () => {
  const { session, panels, sent } = setup()
  const a = session()
  await a.call('checklist', sample)
  for (const items of [[], ['  '], [1]]) await assert.rejects(a.call('checklist', { title: 'new', items }))
  assert.equal(panels.length, 1)
  await assert.rejects(a.call('guide', { step: 0 }))
  assert.match(await a.call('guide', { step: 3 }), /cancelled/)
  assert.deepEqual(sent, [])
  assert.equal((await a.call('progress')).open, true)
  await a.call('close')
  assert.equal((await a.call('progress')).open, false)
})

test('guide only forwards the requested step after approval and never after replacement', async () => {
  const { session, desktop, sent } = setup()
  desktop.confirmGuide = async () => true
  const a = session()
  await a.call('checklist', sample)
  assert.match(await a.call('guide', { step: 3 }), /42/)
  desktop.confirmGuide = async () => {
    await a.call('checklist', { title: 'New', items: ['Another step'] })
    return true
  }
  await a.call('guide', { step: 2 })
  assert.deepEqual(sent, [sample.items[2]])
})

test('desktop protocol pins Guide mode, handles split responses and reports offline', async t => {
  const dir = await mkdtemp('/tmp/opendive-test-')
  const path = join(dir, 'test.sock')
  const requests = []
  const server = createServer(socket => {
    let data = ''
    socket.setEncoding('utf8')
    socket.on('data', part => {
      data += part
      if (!data.endsWith('\n')) return
      requests.push(JSON.parse(data))
      if (requests.length === 1) {
        socket.write('{"value":')
        socket.end('{"task_id":42}}\n')
      } else socket.end('{"offline":true}\n')
    })
  })
  t.after(async () => {
    server.close()
    await rm(dir, { recursive: true })
  })
  server.listen(path)
  await once(server, 'listening')
  const signal = new AbortController().signal
  const step = 'Check "a"\n第二步'
  assert.equal(await startGuide(step, signal, path), 42)
  assert.deepEqual(requests[0], { op: 'run_task', mode: 'guide', text: step })
  await assert.rejects(startGuide('offline', signal, path), /No desktop session/)
  await assert.rejects(startGuide('absent', signal, path + '.missing'), /Connect a local/)
})

test('native panel sends checkbox changes and closes without being shown', { skip: process.platform !== 'darwin' }, async () => {
  let child
  const launch = script => {
    const path = fileURLToPath(new URL('../' + script, import.meta.url))
    child = spawn('/usr/bin/osascript', ['-l', 'JavaScript', path, '--self-test'])
    return child
  }
  const panel = await openLens(sample, AbortSignal.timeout(10000), launch)
  assert.deepEqual(panel.done, [])
  const events = []
  child.stdout.on('data', part => events.push(part))
  const [code] = await once(child, 'close')
  assert.equal(code, 0)
  assert.deepEqual(Buffer.concat(events).toString().trim().split('\n').map(line => JSON.parse(line).done), [[1], [0, 1], [0]])
  assert.deepEqual(panel.done, [0])
  assert.equal(panel.closed, true)
})
