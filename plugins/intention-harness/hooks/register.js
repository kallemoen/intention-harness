// Intention Harness 1.2.0: the pane over the chat box (Aim, Frame, Objective), and a details pane.
// The mod holds no state of the business. It asks the harness program for the pane data,
// and the program works that data out from the record.

const DETAILS = 'intention-harness-details'

let pane = null
let details = null

// The band over the chat box uses the theme's grey, so it sits in the app.
const GREY = 'inactive'
const LABEL_WIDTH = 12

// The details pane uses the design's own palette, which does not follow the
// light and dark theme: it is a light panel wherever it is drawn.
const C = {
  paper: '#ffffff', card: '#fafaf7', rule: '#dcdcd6',
  ink: '#2e2e2c', body: '#4a4a47', dim: '#6e6e6a', label: '#5f5e5a',
  aim: '#DF3300', frame: '#EDAC3A', objective: '#015CF9',
}
const CHIP = { aim: C.aim, frame: C.frame, objective: C.objective }

// Which layers are open in the details pane. The frame opens first.
const open = { aim: false, frame: true, objective: false }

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

  // The details pane: opened with /harness, closed with Escape.
  // One row per layer; pressing a row opens it. The frame's row also draws the
  // map of the frames, which the program builds from the tree.
  on('ui.render', { component: 'Pane' }, async ($, e, next) => {
    if (e.requestId !== DETAILS) return next(e)
    const { Box, Text, Button, Svg } = $.ui.resolve(e)

    const caption = (text) =>
      Text({ color: C.dim, weight: 'medium', children: [text.toUpperCase()] })
    const body = (text) => Text({ color: C.body, children: [text] })

    if (!details || !details.show) {
      return Text({ color: C.dim, children: ['The harness is not set up in this project. Type /intention-harness:start'] })
    }
    if (details.error) {
      return Text({ color: 'red', children: ['The harness notes cannot be read. Type /intention-harness:status'] })
    }

    const section = (title, items) => {
      const list = (items || []).filter(Boolean)
      if (list.length === 0) return null
      return Box({
        flexDirection: 'column',
        children: [caption(title), ...list.map((x) => body(list.length > 1 ? '· ' + x : x))],
      })
    }

    // What was written down about this layer, each line dated and sourced
    const why = (layer) => {
      const lines = layer.why || []
      if (lines.length === 0 && !layer.note) return null
      const children = [caption('Why you are here')]
      if (layer.note) children.push(body('Agreed with you: ' + layer.note))
      for (const w of lines) {
        children.push(Box({
          flexDirection: 'row',
          columnGap: 2,
          children: [
            Box({ width: 18, flexShrink: 0, children: [Text({ color: C.dim, children: [w.date + ' · ' + w.source] })] }),
            Box({ flexGrow: 1, flexShrink: 1, children: [body(w.text)] }),
          ],
        }))
      }
      return Box({ flexDirection: 'column', children })
    }

    // The map: one line of words that draws anywhere, then the picture.
    // An Svg is drawn by the desktop and mobile apps, never by the terminal.
    const map = () => {
      if (!details.map) return null
      const onward = (details.map_text || [])
        .slice(1)
        .filter((l) => l.startsWith('    ->'))
        .map((l) => l.replace('    -> ', ''))
      const children = [caption('Where you are on the map')]
      if (onward.length > 0) children.push(body('Next: ' + onward.join('; ')))
      children.push(Box({
        borderStyle: 'round',
        borderColor: C.rule,
        backgroundColor: C.card,
        padding: 1,
        children: [Svg({ source: details.map, alt: 'The frames of the business and the moves between them', width: 720, height: 396 })],
      }))
      return Box({ flexDirection: 'column', children })
    }

    const detail = (layer) => Box({
      flexDirection: 'column',
      marginLeft: 4,
      marginBottom: 1,
      children: [
        layer.key === 'frame' ? map() : null,
        why(layer),
        section('Intention', [layer.intention]),
        section('Constraints', layer.constraints),
        section('Done when', layer.measures),
        section('Terms', layer.terms),
      ].filter(Boolean),
    })

    const row = (layer, depth) => {
      const key = layer.key
      const isOpen = open[key] === true
      const here = key === 'frame' && details.here
      const cells = [
        Button({
          key: 'ih-' + key,
          label: isOpen ? '⌄' : '›',
          plain: true,
          dimColor: true,
          onPress: () => { open[key] = !open[key]; $.ui.invalidate('ui.render') },
        }),
        Text({ color: CHIP[key] || C.dim, children: ['■'] }),
        Box({ width: 10, flexShrink: 0, children: [Text({ color: C.label, weight: 'medium', children: [layer.layer] })] }),
        Box({ flexGrow: 1, flexShrink: 1, children: [Text({ color: C.ink, wrap: 'truncate', children: [layer.value] })] }),
      ]
      if (here) {
        cells.push(Box({
          flexShrink: 0,
          backgroundColor: C.ink,
          paddingX: 1,
          children: [Text({ color: C.card, weight: 'semibold', children: ['YOU ARE HERE'] })],
        }))
      }
      const children = [Box({ flexDirection: 'row', columnGap: 1, children: cells })]
      if (isOpen) children.push(detail(layer))
      return Box({ flexDirection: 'column', marginLeft: depth * 2, children })
    }

    return Box({
      flexDirection: 'column',
      backgroundColor: C.paper,
      padding: 1,
      children: [
        caption('State: ' + details.state),
        ...details.layers.map((layer, i) => row(layer, i)),
      ],
    })
  })
}
