# Release notes

## 1.2.0 (3 December 2026)

- **The details pane is redrawn.** `/harness` now shows one row per layer, with a colour for each, the value on the row, and `You are here` on the layer the owner is on. A row opens and closes when its control is pressed; the frame opens first.
- **An open row shows why you are there:** the line agreed with the owner, then each fact, belief and choice written down for that layer, with its date and who said it. Then the intention, the constraints, what done looks like, and the terms.
- **A map of the frames.** The frame's row draws the four frames and every move between them, with the one the owner is on marked. The program builds the drawing from `tree.md`, so the map cannot drift from the model.
- **`tree.md` carries the map.** Each frame has a `caption:`, and each entry in `next:` can carry a label in brackets, for example `next: scale (can grow), leave (cannot grow)`. The labels are the words on the arrows.
- **The map is written out as well as drawn.** The pane says the next move in words above the picture, because a drawing is shown by the desktop and mobile apps and never by the terminal.
- The pane over the chat box is unchanged.

### Note on the look

The details pane uses the design's own palette and does not follow the app's light and dark theme. In dark mode it is a light panel.

## 1.1.2 (2 December 2026)

- **The 500,000 USD revenue limit is now in today's money.** It was anchored to 2019, which made the real limit about 620,000 USD today. The clause now reads `500,000 USD (2026)`. The inflation adjustment still applies, from this year on.
- Nothing else in the licence changed, and nothing in the software changed.

## 1.1.1 (2 December 2026)

- **The licence is now the Intention Harness License 1.0.0,** and the revenue limit is 500,000 USD instead of 1,000,000 USD. Everything else in the terms is unchanged: free for one person on their own and for a company under 100 people and under that limit, including on a product that earns money; a larger company needs a licence.
- The licence is a changed copy of a standard source-available licence. A changed copy is no longer that standard licence, so it has its own name, and `plugin.json` now carries `LicenseRef-Intention-Harness-1.0.0` in place of an SPDX id.
- Nothing in the software changed.

## 1.1.0 (2 December 2026)

- **Renamed from Vibe Harness to Intention Harness.** The product doc always used this name. Everything changed with it: the plugin is `intention-harness`, the program is `bin/intention-harness`, the commands are `intention-harness ...`, and the skills are `/intention-harness:start` and `/intention-harness:status`. `/harness` and the `.harness` record folder are unchanged.
- **A banner for the repository**, at `assets/banner.png`.
- **An install line in the plugin README**, so the plugin directory check passes.
- **A licence: PolyForm Small Business 1.0.0.** Free for one person on their own, and for a company under 100 people and 1,000,000 USD of revenue, including on a product that earns money. A larger company needs a licence. `LICENSE.md` is at the root of the repository, and `license` is set in `plugin.json`.
- Nothing in the model, the state machine, the record or the pane changed.

### Updating

There are no published earlier versions, so nothing has to be moved. If you installed 1.0.x by hand, remove the old `vibe-harness` plugin folder first. A `.harness` record written by 1.0.x is read by 1.1.0 without any change.

## 1.0.1 (1 December 2026)

- **The pane over the chat box is back to the style of 0.3.0.** A dim label column, then the value and what waits for the owner on the same line. "Needs you" is yellow and bold, and the objective is bold, as in 0.3.0.
- **No dotted lines between the rows.** In the desktop app they stopped short of the edge, and each one took a full line of height.
- **Kept from 1.0.0:** each layer is one line, and a value that does not fit ends with "…". When the frame is satisfied, its note "Measures met. Choose the next frame." takes the place of "Needs you", so there is still only one mark.

## 1.0.0 (1 December 2026)

The first official version. It follows the MVP product requirements: three layers (aim, frame, objective), one state machine, and a pane over the chat box. A record from 0.x does not carry over: see "Starting again".

### The model

- **Three layers.** The aim (fixed shape; the owner sets the earnings target and the months), the frame (Product/Market Fit, Market/Business Fit, Automate and Scale, Automate and Leave), and the objective (written case by case by the owner and Claude, with measures a third party can observe).
- **Removed:** stages, experiments, activities and tasks. Sub-objectives and tasks come in a later version.

### One state machine

- **Five states:** Aim not set, Finding the frame, No objective, Working on the objective, Frame satisfied.
- **Six events:** set-aim, agree-frame, set-objective, close-objective, close-objective-met, choose-frame. A fact, belief or choice can be logged in any state.
- **Guards.** An event that cannot happen now is refused and names the state. A short name over 50 characters is refused. agree-frame needs at least one logged fact. set-objective needs at least one measure. choose-frame accepts only a frame that can follow the current one.
- **One record per layer:** `aim.log`, `frame.log`, and one `objective-N.log` for each objective. Lines are only added; the state is worked out by replaying them.

### The pane

- **Over the chat box,** not in a sidebar. One line per layer; a value that does not fit ends with "…", so the pane keeps its height.
- **"Needs you"** in amber on the one layer that waits; "Not set" in grey.
- **A quiet "Last reached" line** after an objective is closed.
- **`/harness` opens the details:** intention, constraints, measures and terms of each layer, in their own pane. Escape closes it.

### Claude's side

- **New rules** around the seven things Claude does: get to the right frame, help write a good objective, keep the owner on it, test each request, record what it learns, close the objective, change the frame.
- **The full world view at chat start, a short one on each prompt,** with the events allowed now and their exact form.

### Starting again

- A `.harness` folder from 0.x is detected. The pane and Claude say so, and `/intention-harness:start` moves it to `.harness-old-<date>` and starts a new record.

### Tested and not tested

- Tested here: the program, by playing the whole flow with every refusal, the state blocks, the guard, and the move from an old record.
- Not tested here: the pane, because mods are turned off in this workspace. The pane tests are written but did not run. Two things are a guess: that the band over the chat box draws the dashed line and "…" as in 0.4.1, and the exact test stub for the details command.

## 0.4.2 (1 December 2026)

- **The Aim note names what changed again.** When the Aim needs a new check, the note shows the change that caused it, for example "Look again: Firecrawl plan costs 70 USD a month", in place of "Look again: agree where we are". 0.4.0 had this; 0.4.1 lost it because it started from an older copy of the program.
- **A rule for short text.** The pane shows the first 48 characters of a change. Claude now starts each log text and event detail with what happened, so the reason fits on one line.

## 0.4.1 (30 November 2026)

The pane is drawn the way the app draws its own panes. Nothing about the record or the states changed.

- **The dividers are faint and no longer wrap.** They are a dashed `┈`, dimmed: colour alone could not make them recede, because every theme key is a text colour chosen to be legible against the background, so none is a dark grey in a dark theme. A thinner glyph inks less of each cell instead.
- **How the wrapping was fixed.** A row of `─` had to guess how many cells fit, and the desktop app draws a proportional face where that glyph is wider than a cell, so the row ran onto a second, shorter line. It is now clipped at the edge instead. A box was tried first and reads as a grey slab: a Box fills a whole line's height, so only a glyph can draw a hairline.
- **The colours are theme keys,** so the pane follows the person's light or dark theme: `warning` for amber, `success` for the tick, `inactive` for grey. The five fixed hex values are gone.
- **No filled backgrounds.** "Needs you" and "Not set" are words at the right of the section title, not pills, and a blocked task row has no amber fill behind it.
- **Section titles in sentence case and bold** — Aim, Objective, Activities — grey like the words beneath them, not small capitals. Weight rather than colour sets them apart, so they read the same in a light and a dark theme.
- **A little air under an activity's name**, so its tasks are not glued to it.
- **The arrow sits at the end of the title line**, after whatever the section is waiting on, so the arrows line up down the pane: `›` closed, `▾` open.
- **The opened view is plain rows** on both surfaces, no box and no padding, in the grey the text already had. A background was tried and dropped: every theme colour a mod can reach is a text colour, so one reads as a slab, and the app's own surface tones draw nothing. "Done when" is sentence case.
- **A finished activity uses the `strikethrough` prop** instead of a combining stroke on every character.
- **Only one amber thing at a time.** A future blocker is marked by its `◌` alone; its "You · later" is grey like the other right-hand values.
- The pane tests run and pass, including a new one that fails if a hex colour or a character rule ever comes back.

## 0.4.0 (30 November 2026)

This release moves the pane to the side and gives each activity tasks with owners. The record format is the same, so a `.harness` folder from 0.3.0 still works. Old activities simply have no tasks.

### Changed: the pane is a side pane

- **Three sections: Aim, Objective, Activities.** Each has a small grey label and a line between them.
- **Pills at the right of the label.** "Needs you" (amber) is on the one section that waits for you; if two wait, the higher one wins. "Not set" (grey) is on an empty section.
- **Aim and Objective open and close.** They are closed at the start. Open, they show the intent and "Done when". For Aim, the text comes from the tree. For Objective, it comes from the experiment.
- **Where it shows:** a sidebar in a wide terminal (about 144 columns or more), else above the prompt. Type `/harness` to open it again.

### Added: tasks

- **Each activity has tasks, in order, each with an owner.** ○ to do, ◐ in progress, ✓ done.
- **Blockers are visible before they happen.** A task of yours inside an activity of Claude shows as ◌ "You · later" (amber ring) until the work gets there. Then it shows as ● "You · now" and the Activities section gets "Needs you".
- **Claude can say it is stuck.** `task-blocked` marks a task of Claude that it cannot finish alone, with what it needs.
- **A finished activity is crossed out.** An activity is done when all its tasks are done.
- **The result is an activity.** When the result of an experiment is in, a "Look at the result" activity of yours shows at the top.
- **New events:** `task-added`, `task-started`, `task-finished`, `task-blocked`, `task-unblocked`, `task-dropped`, and `measure-set` for the "Done when" of an experiment.
- **A new rule for Claude:** when it makes the plan, it must find the steps only you can do (a key, a payment, a check, a choice) and record them as your tasks.

### Fixed

- Claude now sees the state of an activity as calculated from its tasks, not only from the activity events.

### Not tested yet

- The pane drawing tests could not run in my workspace, because mods are turned off there. The program and the state of the pane were tested by replaying events. The look of the pane in Claude Code was not seen.

## 0.3.0 (30 November 2026)

This release adds a pane above the chat box that shows where the owner is, and state machines that calculate the pane from the event logs. The record format is the same, so a `.harness` folder from 0.1.0 or 0.2.0 still works.

### Added: the pane

- **Three lines above the chat box:** Aim, Objective, Activities. They stay in the same place in every state.
- **At most one yellow mark.** It shows the one thing that waits for the owner. If two things wait, the higher line gets the mark, and the other shows as plain text.
- **Waiting is quiet.** When the work is done and a result must come from outside, the pane shows what we wait for and until when, with no mark.
- **Three states are one line:** the aim is reached, the work is stopped, or the notes cannot be read. In a project with no record, the pane shows nothing.
- **Needs Claude Code 2.1.287 or later.** It draws in the terminal and in the desktop app.

### Added: the words for the levels

- **Aim:** where the business must get to. Aims can be inside aims, and the pane shows them as a path.
- **Objective:** the one thing that we want to learn or get now. It is an experiment, or "pick experiment".
- **Activities:** pieces of work toward the objective. Each one has one doer: the owner or Claude.
- **Task:** a thing inside an activity that can be observed and finished. Tasks are not stored in this release.

### Added: state machines

- **The state is never stored.** Four small machines calculate it from the events each time: the aim, a stage, an experiment, and one machine for each activity.
- **`machines.json` holds them as tables:** state, event, next state. The file also lists every event with the moment to record it.
- **A new command, `intention-harness event`.** Claude records what happened, for example `activity-started` or `result-recorded`. An event that cannot happen in the current state is refused, and the refusal names the state.
- **A new command, `intention-harness pane --text`.** It prints the pane as the owner sees it.
- **Experiments have a short name.** `choose` now takes a short name and a statement. The pane shows the short name.
- **`confirm` now writes an event,** "agreed", to the log of the level.

### Changed: rules

- The word map has the four new words.
- A new rule tells Claude to record each event at the moment it happens, silently, because the pane is only as correct as the events.
- The plan of an experiment is now the list of activities. When the owner agrees on the list, Claude records `plan-agreed`.

### How it was tested

- All 15 pane states were replayed from lists of events with no AI.
- The pane drawing has 5 tests that run with `claude plugin test`, for the terminal and the desktop app.
- The pane was not seen in a live session yet. The layout can need changes.

### Not in this release

- **Planning before building.** The pane shows "Agree on the plan", but nothing stops Claude when it builds before that. This stays open.
- Activities belong to an experiment, or to a stage that has no experiments. They are a list, not levels of the tree.
- No events come from Claude Code itself yet. All events are recorded by Claude.

### How to update

Replace the old `intention-harness` folder with the new one. In a running session, type `/reload-plugins`, or start a new session. An experiment that was open before the update shows "Agree on the plan", because it has no activities yet.

## 0.2.0 (30 November 2026)

This release comes from the first test by Kalle on a real project (Weave). It changes how the AI talks with the owner, and it fixes two places where the tree did not fit a real business. The record format is the same, so a `.harness` folder from 0.1.0 still works.

### Changed: how the AI talks with the owner

- **A word map.** The structure keeps its formal terms. The rules now tell the AI how to say each term to the owner: intention is "aim", constraint is "a rule that we keep to", measure is "how we know that it is done", and so on.
- **The record work is silent.** The AI no longer tells the owner that it recorded, logged, checked or confirmed something. If the owner asks, it tells them plainly.
- **Five principles**, in the rules:
  - A. One question at a time.
  - B. Say why before you ask, in terms of the owner's business.
  - C. The AI proposes the question. The owner proposes the answer.
  - D. Accept what the owner says, and record it as what it is. Ask from interest, not as a test.
  - E. Talk about the business, not about the harness. Normal sentences, not forms. No lectures.
- **The cold start is new.** It asks one question at a time. It explains what changes for the owner, and not how the harness is built. It looks at the project first, so that it does not ask for things that it can see.

### Changed: the role of the AI at the lowest level

- **The owner makes the plan of an experiment.** The AI proposes what to learn next and why, and a first idea of how we know that it worked. The owner makes the plan and sets the numbers. The AI gives feedback on the plan against the aim, the rules and the budget.
- **Guesses are said as guesses.** When the AI has a thought about the owner's market, it says that it is a guess, or it asks. It must not make up numbers about the market and build a conclusion on them.

### Added: beliefs

- **A third kind of event: `belief`.** A hunch of the owner is acceptable. It is recorded as a belief, and the AI does not push for proof. The kinds are now `fact`, `belief` and `choice`.
- **Three answers for each measure:** true by a fact, believed by the owner, or not known.
- **Removed:** the cold start line "do not accept a claim without the fact behind it".

### Changed: the tree

- **The user and the customer are not always the same.** A customer is now "the party that pays": a user who pays, or a different party that pays because of the users. This changes the terms and one measure at the top level, and the definition and the measures of product/market fit and market/business fit.
- **Product/market fit is less rigid.** The constraint is now only "do only work that pays back now". A new notes section gives the spirit: it is about new investment, it does not say that work must be done by hand, and a thing that is built already is often the cheapest way.
- **Experiment** now lists what the owner sets: the plan, the money and time, and how we know that it worked.
- **New in the tree format:** a `## Notes` section for each intention. The AI gets it with the level.

### Changed: inside

- The rules now come through their own hook at the start of a chat. The state and the rules are two texts, so that each one stays under the size limit of a hook.
- The short state block on each turn now ends with a reminder: normal words, one question at a time, silent notes.

### Not in this release

- **Planning before building.** In the test, the AI started to write code before there was an approved plan. This is open. Kalle will handle it with a separate skill.
- The names "product/market fit" and "market/business fit" are not in the word map. The AI can still say them to the owner.
- The formal docs (the Claude doc of the solopreneur example) do not have these tree changes yet.

### How to update

Replace the old `intention-harness` folder with the new one. In a running session, type `/reload-plugins`, or start a new session.

## 0.1.0 (30 November 2026)

First prototype: the tree, one event log for each level, the path, the four actions (`log`, `confirm`, `choose`, `end`), the state block on every turn, the cold start skill and the status skill.
