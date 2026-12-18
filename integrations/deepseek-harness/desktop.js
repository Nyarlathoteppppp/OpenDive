import { spawn } from 'node:child_process'
import { createConnection } from 'node:net'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

function runPanel(script, input, signal) {
  if (process.platform !== 'darwin') throw new Error('OpenDive requires a Mac running DeepSeek Harness locally.')
  const file = fileURLToPath(new URL(script, import.meta.url))
  const child = spawn('/usr/bin/osascript', ['-l', 'JavaScript', file], { signal })
  // A failed launch can close the pipe before the input has drained.
  child.stdin.on('error', () => child.kill())
  child.stdin.end(input)
  return child
}

// The panel stays alive after the calling turn. Its first event signals UI readiness.
export function openLens({ title, items }, signal, launch = runPanel) {
  signal.throwIfAborted()
  const child = launch('lens.js', JSON.stringify({ title, items }))
  const panel = {
    title, items, done: [], closed: false,
    close() {
      if (!this.closed) child.kill()
      this.closed = true
    },
  }
  return new Promise((resolve, reject) => {
    const events = createInterface({ input: child.stdout })
    let errorText = ''
    child.stderr.setEncoding('utf8').on('data', text => { errorText += text })
    const onAbort = () => {
      panel.close()
      reject(signal.reason)
    }
    signal.addEventListener('abort', onAbort, { once: true })
    child.on('error', reject)
    child.once('close', () => {
      signal.removeEventListener('abort', onAbort)
      panel.closed = true
      reject(new Error(errorText.trim() || 'OpenDive closed before the checklist was ready.'))
    })
    events.on('line', line => {
      try {
        panel.done = JSON.parse(line).done
        signal.removeEventListener('abort', onAbort)
        resolve(panel)
      } catch (error) {
        panel.close()
        reject(error)
      }
    })
  })
}

export function confirmGuide(step, signal) {
  const child = runPanel('confirm.js', step, signal)
  return new Promise((resolve, reject) => {
    let answer = ''
    let message = ''
    child.stdout.setEncoding('utf8').on('data', text => { answer += text })
    child.stderr.setEncoding('utf8').on('data', text => { message += text })
    child.on('error', reject)
    child.once('close', code => {
      if (code !== 0) reject(new Error(message.trim() || 'Could not display the guide prompt.'))
      else resolve(answer.trim() === 'yes')
    })
  })
}

// Same one-line request/response as Bridge.call in src/freefall/mcp/__init__.py.
// Connect only to an existing desktop app. Never start a separate capture session.
export async function startGuide(step, signal, path = join(homedir(), '.freefall', 'control-8765.sock')) {
  signal.throwIfAborted()
  const socket = createConnection({ path, signal })
  socket.setEncoding('utf8')
  let response = ''
  try {
    socket.write(JSON.stringify({ op: 'run_task', mode: 'guide', text: step }) + '\n')
    for await (const text of socket) response += text
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ECONNREFUSED') {
      throw new Error('Connect a local OpenDive / Freefall desktop session on the default port first. Your checklist still works.')
    }
    throw error
  } finally {
    socket.destroy()
  }
  const reply = JSON.parse(response)
  if (reply.error) throw new Error(reply.error)
  if (reply.offline) throw new Error('No desktop session connected. Your checklist still works.')
  return reply.value.task_id
}
