import { defineTool } from '@deepseek-ai/dsh-tools'
import * as desktop from './desktop.js'

export const name = 'opendive'
export const inject = ['tools']

function progress(panel) {
  if (!panel || panel.closed) return { open: false, steps: [] }
  return {
    open: true,
    title: panel.title,
    steps: panel.items.map((text, i) => ({ number: i + 1, text, done: panel.done.includes(i) })),
  }
}

const checklistOutput = {
  schema: {
    type: 'object', additionalProperties: false,
    properties: {
      open: { type: 'boolean', required: true },
      title: { type: 'string' },
      steps: {
        type: 'array', required: true,
        items: {
          type: 'object', additionalProperties: false,
          properties: {
            number: { type: 'integer', required: true },
            text: { type: 'string', required: true },
            done: { type: 'boolean', required: true },
          },
        },
      },
    },
  },
  render: (_, result) => [{
    type: 'text',
    text: result.open
      ? [result.title, ...result.steps.map(s => (s.done ? '[x] ' : '[ ] ') + s.number + '. ' + s.text)].join('\n')
      : 'No OpenDive checklist is open in this session.',
  }],
}

const messageOutput = {
  schema: { type: 'string' },
  render: (_, text) => [{ type: 'text', text }],
}

export function apply(ctx) {
  registerTools(ctx, desktop)
}

export function registerTools(ctx, host) {
  const panels = new Map()
  ctx.effect(() => () => {
    for (const panel of panels.values()) panel.close()
    panels.clear()
  })

  function register(name, description, parameters, output, run) {
    ctx.tools.register(defineTool({
      name, description, parameters, output,
      async execute(args, exec) {
        const agent = exec.agent
        if (!agent) throw new Error('OpenDive requires an active Harness conversation.')
        return run(args, agent, exec.signal)
      },
    }))
  }

  register('opendive_checklist',
    'Pin a floating OpenDive checklist above Mac windows when requested. Replaces this conversation’s previous checklist. Use short, actionable steps. No screen capture or automatic actions.',
    {
      title: { type: 'string', required: true, description: 'Short title in the user’s language' },
      items: { type: 'array', items: { type: 'string' }, required: true, description: 'Ordered instructions to check off manually' },
    },
    checklistOutput,
    async ({ title, items }, agent, signal) => {
      if (!title.trim() || !items.length || items.some(item => !item.trim())) {
        throw new Error('Supply a title and at least one step. Every step needs text.')
      }
      const panel = await host.openLens({ title, items }, signal)
      const previous = panels.get(agent)
      if (!previous) {
        agent.ctx.effect(() => () => {
          panels.get(agent)?.close()
          panels.delete(agent)
        })
      }
      panels.set(agent, panel)
      previous?.close()
      return progress(panel)
    })

  register('opendive_progress',
    'Read the check marks on the current conversation’s OpenDive checklist. Use them to resume at the first unfinished step, or explain a step the user is stuck on.',
    {}, checklistOutput, (_, agent) => progress(panels.get(agent)))

  register('opendive_close',
    'Close the floating OpenDive checklist for this conversation at the user’s request.',
    {}, messageOutput, (_, agent) => {
      const panel = panels.get(agent)
      if (!panel || panel.closed) return 'No OpenDive checklist is open.'
      panel.close()
      return 'OpenDive checklist closed.'
    })

  register('opendive_guide',
    'Only when asked for on-screen guidance, request Mac confirmation to send one checklist step to a running OpenDive / Freefall desktop session in Guide mode. The desktop app uses its own screen permissions and model. This does not check off the step.',
    { step: { type: 'integer', required: true, description: 'One-based number from opendive_progress' } },
    messageOutput,
    async ({ step }, agent, signal) => {
      const panel = panels.get(agent)
      const text = panel?.items[step - 1]
      if (!text || panel.closed) throw new Error('Choose a step from an open checklist with opendive_progress.')
      if (!await host.confirmGuide(text, signal)) return 'Guide cancelled. No step was sent.'
      if (panels.get(agent) !== panel || panel.closed) return 'The checklist changed. No step was sent.'
      const id = await host.startGuide(text, signal)
      return 'Guide started in the desktop app (task ' + id + ').'
    })
}
