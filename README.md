![The Intention Harness — it gives your AI the bigger picture of your business, so that its work stays on what is essential right now. A plugin for Claude Code.](assets/banner.png)

# Intention Harness

Most AI tools give the AI more ways to act. This one changes how the AI thinks. It gives your AI the bigger picture of your business, so that all its work is aligned with what is essential right now. The result is an AI that does not only build what you ask for. It also helps you to stay on the work that gets you users who pay.

It holds that picture in three layers, keeps it true, and shows it to you in a small pane over the chat box:

- **Aim:** a software business that earns on its own. You set the numbers: how much a month, for how many months.
- **Frame:** where the business is now, for example Product/Market Fit.
- **Objective:** the one thing you and Claude agree to reach next, with measures anyone could check.

When you ask for work that does not serve the objective, Claude says so and gives the reason. The decision stays yours.

## Install

You need Claude Code 2.1.287 or later, in the terminal or in the Code tab of the Claude desktop app.

Copy this and give it to Claude Code:

```
Install the Intention Harness plugin for me:
1. Run: claude plugin marketplace add kallemoen/intention-harness
2. Run: claude plugin install intention-harness@intention-harness
3. Tell me to restart Claude Code (or run /reload-plugins), then to type /intention-harness:start in the project I want to use it in.
If a step fails, show me the error and do not try other ways to install it.
```

Or do it yourself: type `/plugin marketplace add kallemoen/intention-harness`, then `/plugin install intention-harness@intention-harness`, restart, and type `/intention-harness:start` in your project.

## Use

- `/intention-harness:start` sets it up in a project. Claude asks a few questions, one at a time.
- `/intention-harness:status` tells you where you are.
- `/harness` shows the full details of the aim, the frame and the objective.

Your notes stay in a `.harness` folder in your project.

## Status

Version 1.1.2. An early version, tested by its maker. Feedback is welcome in the GitHub issues.

## License

Intention Harness License 1.0.0. In plain words:

- You may use it, change it and share it if you are on your own, or in a company with fewer than 100 people and under 500,000 USD of revenue in the last tax year.
- You may use it on a product that earns money, as long as you are under those limits.
- A company over those limits needs a licence from me.

The full text is in [LICENSE.md](LICENSE.md). That text decides, not this summary.
