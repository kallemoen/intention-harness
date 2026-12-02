---
name: start
description: Set up the Intention Harness in this project (cold start), or start again when the notes are from an older version. Learns the owner's aim numbers and where the business is now.
disable-model-invocation: true
---

# Start the Intention Harness

Follow these steps in order. Ask one question at a time, and say why before you ask. Talk about the business, not the harness.

1. Run `intention-harness init` in the project folder. If it says the project already has a record, run `intention-harness state --full`, tell the owner in one or two sentences where they are, and stop here.
2. Introduce the harness in two or three plain sentences: it helps you and the owner agree on what matters most for the business right now, so that you can suggest the right work and help the owner stay on it, not on shiny features. The pane over the chat box shows the aim, the frame and the objective at all times, and `/harness` opens their details.
3. Ask the earnings target: how much money a month the business should earn on its own. Then ask for how many months in a row it must hold to count. Write a short name of 50 characters or less, for example "Solo business: €3,000 a month, 6 months", and run `intention-harness event set-aim "<short name>" "<target>" <months>`.
4. Ask about the business as it is now, one question at a time: who uses the product, who pays, how much money comes in, and how users find it. Log each answer with `intention-harness log frame <fact|belief> owner-said "<text>"`.
5. Run `intention-harness state --full` to read the four frames. Tell the owner in plain words which frame you think the business is in, and why. When the owner agrees, run `intention-harness event agree-frame <frame id> "<where the business is, in one line>"`.
6. Say that the next step is an objective, and help the owner write it (rule 2 in the rules).
