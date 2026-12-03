import { expect, test } from 'claude-code/testing'

// What Claude Code passes to a ui.render hook for the band over the chat box
const BAND = {
  plugin: 'intention-harness',
  component: 'AbovePrompt',
  requestId: 'band',
  viewport: { columns: 100, rows: 30 },
  props: { hasSurvey: false, isWorking: false, maxRows: 8, bodyColumns: 90, scroll: { offset: 0, bodyRows: 8 }, view: {} },
} as const

const DETAILS = {
  plugin: 'intention-harness',
  component: 'Pane',
  requestId: 'intention-harness-details',
  viewport: { columns: 100, rows: 30 },
  props: { title: 'Intention Harness details', isFocused: true, bodyColumns: 80, placement: 'inline', scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const

const row = (label, value, status = '', need = false, dim = false, note = '') => ({ label, value, status, need, dim, note })
const AIM = 'Solo business: €3,000 a month, 6 months'

const INSTALLED = { show: true, one: null, state: 'no-aim', last: '', rows: [row('Aim', 'Set the goals of the business', 'Needs you', true, true), row('Frame', '', 'Not set'), row('Objective', '', 'Not set')] }
const WORKING = { show: true, one: null, state: 'working', last: '', rows: [row('Aim', AIM), row('Frame', 'Product/Market Fit'), row('Objective', '10 paying users of one kind, back every week')] }
const REACHED = { show: true, one: null, state: 'no-objective', last: 'Last reached: 10 paying users of one kind, back every week', rows: [row('Aim', AIM), row('Frame', 'Product/Market Fit'), row('Objective', 'Set an objective', 'Needs you', true, true)] }
const SATISFIED = { show: true, one: null, state: 'frame-satisfied', last: '', rows: [row('Aim', AIM), row('Frame', 'Product/Market Fit', 'Needs you', true, false, 'Measures met. Choose the next frame.'), row('Objective', '', 'Not set')] }
const MAP_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="852" height="468"><rect width="852" height="468"/></svg>'
const DETAIL_DATA = { show: true, state: 'Working on the objective', state_id: 'working', here: 'pmf',
  map: MAP_SVG,
  map_text: ['Product/Market Fit  <- you are here', '    -> Market/Business Fit (measures true)'],
  layers: [
  { key: 'aim', layer: 'Aim', value: AIM, intention: 'A self-serve software product business that earns on its own.', constraints: ['No employees.'], measures: ['Earnings at target, 6 months in a row.'], terms: ['Earnings: money in minus money out.'], why: [] },
  { key: 'frame', layer: 'Frame', value: 'Product/Market Fit', intention: 'A real group of users with a real problem.', constraints: ['Do only work that pays back now.'], measures: ['Users come back.'], terms: [], note: 'Some use, little money.', why: [{ date: '1 Dec', source: 'owner said', kind: 'fact', text: '12 renters used it this month, 2 paid' }] },
  { key: 'objective', layer: 'Objective', value: '10 paying users', intention: 'Ten renters pay and come back.', constraints: [], measures: ['10 users have paid.'], terms: [], why: [] },
] }

function stubs(on, data) {
  on('session.start', () => ({ cwd: '/work' }))
  on('process.run', (_$, e) => ({ value: { exitCode: 0, stdout: JSON.stringify(e && e.argv && e.argv.includes && e.argv.includes('details') ? DETAIL_DATA : data), stderr: '' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('command.register', () => ({ value: undefined }))
  on('ui.render', () => ({ type: 'Text', props: {}, children: ['drawn by Claude Code'] }))
}

test('installed: the aim waits, the others are not set', async ($, on) => {
  stubs(on, INSTALLED)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  const need = await ui.find({ type: 'Text', text: 'Needs you' })
  expect(need.props.color).toBe('yellow')
  expect((await ui.find({ type: 'Text', text: 'Not set' })).props.dimColor).toBe(true)
  expect(await ui.find({ type: 'Text', text: 'Set the goals of the business' })).toBeDefined()
})

test('every value is one line and can never wrap', async ($, on) => {
  stubs(on, WORKING)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect((await ui.find({ type: 'Text', text: AIM })).props.wrap).toBe('truncate')
    expect((await ui.find({ type: 'Text', text: /10 paying users/ })).props.wrap).toBe('truncate')
    // The style of 0.3.0: no dividers between the rows
    expect(await ui.find({ type: 'Text', text: /┈/ })).toBeUndefined()
    expect(await ui.find({ type: 'Text', text: 'Needs you' })).toBeUndefined()
    await ui.unmount()
  }
})

test('objective reached: the last one shows on a quiet line', async ($, on) => {
  stubs(on, REACHED)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  expect((await ui.find({ type: 'Text', text: /Last reached/ })).props.dimColor).toBe(true)
})

test('frame satisfied: one Needs you, on the frame, with its note', async ($, on) => {
  stubs(on, SATISFIED)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  const note = await ui.find({ type: 'Text', text: 'Measures met. Choose the next frame.' })
  expect(note.props.color).toBe('yellow')
  expect(await ui.find({ type: 'Text', text: 'Needs you' })).toBeUndefined()
})

test('notes from an older version or that cannot be read: one line', async ($, on) => {
  stubs(on, { show: true, one: { text: 'The harness notes cannot be read. Type /intention-harness:status', tone: 'error' } })
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  expect(await ui.find({ type: 'Text', text: /cannot be read/ })).toBeDefined()
})

test('no record: the band is left to Claude Code', async ($, on) => {
  stubs(on, { show: false })
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  expect(await ui.find({ type: 'Text', text: 'drawn by Claude Code' })).toBeDefined()
})

test('/harness opens the details pane, with the frame open', async ($, on) => {
  stubs(on, WORKING)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  await $.command.run({ command: 'harness' })
  const ui = await $.ui.mount({ ...DETAILS, surface: 'desktop' })
  // Every layer has a row, and the frame's row is open
  expect(await ui.find({ type: 'Text', text: 'Aim' })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: 'Product/Market Fit' })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: 'DONE WHEN' })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: 'Users come back.' })).toBeDefined()
  // The one layer the owner is on is marked
  expect(await ui.find({ type: 'Text', text: 'YOU ARE HERE' })).toBeDefined()
  // A closed layer shows its value and nothing more
  expect(await ui.find({ type: 'Text', text: '10 users have paid.' })).toBeUndefined()
})

test('the map is drawn from the program, and says the next move in words', async ($, on) => {
  stubs(on, WORKING)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  await $.command.run({ command: 'harness' })
  const ui = await $.ui.mount({ ...DETAILS, surface: 'desktop' })
  const svg = await ui.find({ type: 'Svg' })
  expect(svg).toBeDefined()
  expect(svg.props.source).toBe(MAP_SVG)
  expect(svg.props.alt.length > 0).toBe(true)
  // An Svg is never drawn in the terminal, so the move is also written out
  expect(await ui.find({ type: 'Text', text: /^Next: Market\/Business Fit/ })).toBeDefined()
})

test('each layer has a row that can be pressed', async ($, on) => {
  stubs(on, WORKING)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  await $.command.run({ command: 'harness' })
  const ui = await $.ui.mount({ ...DETAILS, surface: 'desktop' })
  for (const key of ['ih-aim', 'ih-frame', 'ih-objective']) {
    expect(await ui.find({ type: 'Button', key })).toBeDefined()
  }
})

test('the dated lines say when and who said it', async ($, on) => {
  stubs(on, WORKING)
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  await $.command.run({ command: 'harness' })
  const ui = await $.ui.mount({ ...DETAILS, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: 'WHY YOU ARE HERE' })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: '1 Dec · owner said' })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /Agreed with you: Some use/ })).toBeDefined()
})

test('the pane follows the events in the middle of a turn', async ($, on) => {
  let current: unknown = INSTALLED
  on('session.start', () => ({ cwd: '/work' }))
  on('process.run', () => ({ value: { exitCode: 0, stdout: JSON.stringify(current), stderr: '' } }))
  on('command.register', () => ({ value: undefined }))
  on('ui.render', () => ({ type: 'Text', props: {}, children: ['drawn by Claude Code'] }))
  on('classic.PostToolUse', () => ({}))
  on('turn.complete', () => ({ text: '' }))
  await $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  expect(await ui.find({ type: 'Text', text: 'Set the goals of the business' })).toBeDefined()
  current = WORKING
  await $.classic.PostToolUse({ tool_name: 'Bash', tool_input: { command: 'intention-harness event set-objective "x" "y" --measure "z"' } })
  expect(await ui.find({ type: 'Text', text: AIM })).toBeDefined()
  current = INSTALLED
  await $.classic.PostToolUse({ tool_name: 'Bash', tool_input: { command: 'ls' } })
  expect(await ui.find({ type: 'Text', text: AIM })).toBeDefined()
  await $.turn.complete({ turnId: 't', answer: 'done', durationMs: 5, isAborted: false, usage: null })
  expect(await ui.find({ type: 'Text', text: 'Set the goals of the business' })).toBeDefined()
})
