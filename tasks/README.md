# tasks/

- `T-NNN-short-slug.md`: one task. Copy `TEMPLATE.md`. Numbers go up, never reused. Slug is lowercase words with dashes.
- `STATUS.md`: index of all tasks.
- `QUESTIONS.md`: the only place to ask the owner.

## Claiming
Nobody has a branch. A task is claimed by name: the agent's id appears in the `owner` column of STATUS.md and in the task file's `owner:` field. A Muse asks the owner or the Instinct agent to record its claim; the claim holds once committed. Work is submitted as complete files plus a handoff note, and committed by the owner's account with a `Produced-by:` trailer. Rules: docs/PROTOCOL.md.
