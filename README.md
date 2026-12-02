# Vibe Harness

A Claude Code plugin for solo builders who want their product to become a business.

Building with AI is fast, so it is easy to spend a day on features and refactors that feel like progress but do not grow the business. The Vibe Harness gives Claude a picture of your business in three layers, keeps that picture true, and shows it to you in a small pane over the chat box:

- **Aim:** a software business that earns on its own. You set the numbers: how much a month, for how many months.
- **Frame:** where the business is now, for example Product/Market Fit.
- **Objective:** the one thing you and Claude agree to reach next, with measures anyone could check.

When you ask for work that does not serve the objective, Claude says so and gives the reason. The decision stays yours.

## Install

You need Claude Code 2.1.287 or later, in the terminal or in the Code tab of the Claude desktop app.

Copy this and give it to Claude Code:

```
Install the Vibe Harness plugin for me:
1. Run: claude plugin marketplace add kallemoen/vibe-harness
2. Run: claude plugin install vibe-harness@vibe-harness
3. Tell me to restart Claude Code (or run /reload-plugins), then to type /vibe-harness:start in the project I want to use it in.
If a step fails, show me the error and do not try other ways to install it.
```

Or do it yourself: type `/plugin marketplace add kallemoen/vibe-harness`, then `/plugin install vibe-harness@vibe-harness`, restart, and type `/vibe-harness:start` in your project.

## Use

- `/vibe-harness:start` sets it up in a project. Claude asks a few questions, one at a time.
- `/vibe-harness:status` tells you where you are.
- `/harness` shows the full details of the aim, the frame and the objective.

Your notes stay in a `.harness` folder in your project.

## Status

Version 1.0.1. An early version, tested by its maker. Feedback is welcome in the GitHub issues.
