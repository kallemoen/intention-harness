# Intention Harness 1.2.0

A Claude Code plugin for solo builders who want their product to become a business, and who drift into comfortable work. It gives Claude a world view of the business in three layers, keeps that view true, and shows it to you in a pane over the chat box.

```
Aim         Solo business: €3,000 a month, 6 months
Frame       Product/Market Fit
Objective   10 paying users of one kind, back every week
```

## The three layers

- **Aim:** a self-serve software business that earns on its own, where your only regular work is maintenance. The same for everyone. You set the numbers: the earnings target and how many months in a row.
- **Frame:** where the business is now: Product/Market Fit, Market/Business Fit, Automate and Scale, or Automate and Leave.
- **Objective:** what you and Claude agree to reach next inside the frame, with measures anyone could check. You write it together, case by case.

"Needs you" in yellow shows on the one layer that waits for you. Type `/harness` to see the intention, constraints, measures and terms of each layer.

## Install and start

1. Install the plugin in Claude Code (2.1.287 or later, in the terminal or the Code tab of the desktop app):

   ```
   /plugin install intention-harness --marketplace kallemoen/intention-harness
   ```

2. In your project, type `/intention-harness:start`. Claude asks for your aim numbers, then about your business, one question at a time.
3. Type `/intention-harness:status` at any time to hear where you are.

A project with notes from version 0.x is told so. Starting again keeps the old notes in a `.harness-old-<date>` folder.

## How it works

- **One state machine** with five states: Aim not set, Finding the frame, No objective, Working on the objective, Frame satisfied. It is in `machines.json` as a table of moves.
- **Claude moves it only with events,** run as `intention-harness event …`. An event that cannot happen now is refused, and the refusal names the state. A short name over 50 characters is refused.
- **The record** is in `.harness/logs`: one log for the aim, one for the frame, and one for each objective. Lines are only added.
- **The state is never stored.** The program works it out by replaying the record. Claude gets the full world view at chat start and a short one on each prompt. The pane shows the same state.
- **The guard** stops Claude from editing `.harness` directly.
- **`/harness` opens the details,** one row per layer. A row opens to show why you are there, the intention, the constraints and what done looks like. The frame's row also draws the map of the frames, built from `tree.md`, with the one you are on marked.

## The files

| File | What it is |
|---|---|
| `tree.md` | The aim and the four frames: intention, constraints, measures, terms. |
| `machines.json` | The state machine: states, moves and the form of each event. |
| `rules.md` | What Claude must do, given at the start of each chat. |
| `bin/intention-harness` | The program: the only writer of the record. It also builds the state block and the pane data. |
| `hooks/hooks.json` | Runs the program at chat start, on each prompt, and before each file edit. |
| `hooks/register.js` | Draws the pane over the chat box and the details pane, and adds `/harness`. |
| `tests/pane.test.ts` | Tests for the pane. Run `claude plugin test` in the plugin folder. |
| `skills/start`, `skills/status` | The cold start, and a status in plain words. |

## License

Intention Harness License 1.0.0. Free for one person on their own, and for a company with fewer than 100 people and under 500,000 USD of revenue, including on a product that earns money. A larger company needs a licence. The full text is in `LICENSE.md` at the root of the repository.
