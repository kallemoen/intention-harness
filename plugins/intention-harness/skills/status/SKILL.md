---
name: status
description: Show the owner where they are with the Intention Harness, in normal words, and what is needed next.
disable-model-invocation: true
---

# Status

1. Run `intention-harness state --full`.
2. If it says there is no record, or the notes are from an older version, offer `/intention-harness:start`.
3. Otherwise tell the owner in a few plain sentences: the aim, the frame and what it means, the objective and how close its measures are, and the one thing that waits for them, if any. Do not list commands or talk about the record.
4. If the pane said the notes cannot be read, run `intention-harness show`, find the line that cannot be read, and tell the owner what you found. Do not edit .harness by hand.
