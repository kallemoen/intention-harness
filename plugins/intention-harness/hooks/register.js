// Intention Harness 1.1.1: the pane over the chat box (Aim, Frame, Objective), and a details pane.
// The mod holds no state of the business. It asks the harness program for the pane data,
// and the program works that data out from the record.

const DETAILS = 'intention-harness-details'

let pane = null
let details = null

// The details pane uses the theme's grey for its labels.
const GREY = 'inactive'
const LABEL_WIDTH = 12

async function run($, args) {
  const result = await $.process.run(['python3', $.plugin.root + '/bin/intention-harness', ...args])
  return result.exitCode === 0 ? JSON.parse(result.stdout) : null
}

// Ask the program for the pane data, then ask Claude Code to draw again.
async function refresh($) {
  try {
    pane = await run($, ['pane'])
  } catch (err) {
    pane = null
  }
  $.ui.invalidate('ui.render')
}

async function openDetails($) {
  try {
    details = await run($, ['details'])
  } catch (err) {
    details = null
  }
  await $.ui.open({ id: DETAILS, title: 'Intention Harness details', focus: true, closeOnEscape: true })
  $.ui.invalidate('ui.render')
}

export function register(on) {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    try {
      await $.command.register({ name: 'harness', description: 'Show the details of the aim, the frame and the objective' })
    } catch (err) {
      // a command with this name exists already: the pane still works
    }
    return result
  })

  // The owner opens the details: definition, constraints, measures and terms of each layer
  on('command.run', { command: 'harness' }, async ($) => {
    await openDetails($)
    return {}
  })

  // After each turn: the record can have new events
  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })

  // After a shell command that ran the harness program, so the pane moves in the middle of a turn
  on('classic.PostToolUse', async ($, e, next) => {
    const result = await next(e)
    const command = e && e.tool_input && e.tool_input.command
    if (e && e.tool_name === 'Bash' && typeof command === 'string' && command.includes('intention-harness')) await refresh($).catch(() => {})
    return result
  })

  // The pane over the chat box, in the style of 0.3.0: a dim label column, then the value
  // and what waits. One line per layer; a value that does not fit ends with "…".
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (!pane || !pane.show) return next(e)
    const { Box, Text } = $.ui.resolve(e)

    // The one thing that waits for the owner
    const mark = (text) => Text({ color: 'yellow', bold: true, children: [text] })
    const dim = (text) => Text({ dimColor: true, children: [text] })

    if (pane.one) {
      const one = pane.one
      if (one.tone === 'error') return Text({ color: 'red', wrap: 'truncate', children: [one.text] })
      return Text({ dimColor: true, wrap: 'truncate', children: [one.text] })
    }

    const row = (label, children) =>
      Box({
        flexDirection: 'row',
        children: [Box({ width: LABEL_WIDTH, flexShrink: 0, children: [dim(label)] }), Box({ flexDirection: 'column', flexGrow: 1, flexShrink: 1, children })],
      })

    // The value, then what waits: a mark when it waits for the owner, else dim
    const line = (r, emphasis) => {
      const parts = []
      if (r.value) parts.push(Box({ flexShrink: 1, children: [Text({ dimColor: r.dim, bold: emphasis && !r.dim, wrap: 'truncate', children: [r.value] })] }))
      const waits = r.need ? (r.note || r.status) : r.status
      if (waits) parts.push(Box({ flexShrink: 0, children: [r.need ? mark(waits) : dim(waits)] }))
      return Box({ flexDirection: 'row', columnGap: 2, children: parts })
    }

    const rows = pane.rows || []
    return Box({
      flexDirection: 'column',
      children: rows.map((r) => {
        const lines = [line(r, r.label === 'Objective')]
        if (r.label === 'Objective' && pane.last) lines.push(Text({ dimColor: true, wrap: 'truncate', children: [pane.last] }))
        return row(r.label, lines)
      }),
    })
  })

  // The details pane: opened with /harness, closed with Escape
  on('ui.render', { component: 'Pane' }, async ($, e, next) => {
    if (e.requestId !== DETAILS) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const grey = (text) => Text({ color: GREY, children: [text] })

    if (!details || !details.show) return grey('The harness is not set up in this project. Type /intention-harness:start')
    if (details.error) return Text({ color: 'red', children: ['The harness notes cannot be read. Type /intention-harness:status'] })

    const part = (label, items) => {
      if (!items || items.length === 0) return null
      return Box({ flexDirection: 'column', marginTop: 1, children: [grey(label), ...items.map((x) => Text({ children: [x] }))] })
    }
    const layer = (l) => Box({
      flexDirection: 'column',
      marginBottom: 1,
      children: [
        Text({ children: [l.layer + ': ' + l.value] }),
        part('Intention', l.intention ? [l.intention] : []),
        part('Constraints', l.constraints),
        part('Measures', l.measures),
        part('Terms', l.terms),
        part('Where the business is', l.note ? [l.note] : []),
      ].filter(Boolean),
    })
    return Box({ flexDirection: 'column', children: [grey('State: ' + details.state), ...details.layers.map(layer)] })
  })
}
