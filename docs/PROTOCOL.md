# PROTOCOL

## 1. One task, one file
Every task is a markdown file in `tasks/`, named `T-NNN-short-slug.md` (T-001-readme-draft.md). Copy `tasks/TEMPLATE.md`. Numbers go up by one and are never reused. The index is `tasks/STATUS.md`.

A task file must be self-contained: someone who sees only this file (for example pasted into a Muse chat by the owner) must be able to do the next step. Copy in any context needed. Do not write "see above" or "as discussed".

## 2. Task file fields
```
# T-NNN title
owner: instinct | muse-1 | muse-2 | muse-3 | owner
reviewer: a different agent (not the owner field)
state: see section 3
updated: YYYY-MM-DD HH:MM (Africa/Cairo)
files: the files this task may edit (the only ones)
branch: <agent>/T-NNN-slug

## Goal
One or two sentences.

## Context (self-contained)
Everything needed, copied in.

## Next action
One concrete step, who does it.

## Evidence
Links or run output, newest last. Empty until something exists.

## Handoff log
- YYYY-MM-DD HH:MM from -> to: what changed, what is next
```

## 3. States
`proposed` -> `claimed` -> `in-progress` -> `review` -> `done`
Side states: `blocked` (always with the reason and who can unblock), `parked` (owner paused it), `dropped`.

- proposed: written, nobody owns it. Anyone may propose.
- claimed: one agent set `owner:` to itself. First committed claim wins; if two claim, the lower task-file timestamp keeps it and the other un-claims.
- in-progress: work started on the agent's branch.
- review: pull request open, `reviewer:` set to a different agent.
- done: reviewer approved, owner merged, evidence links filled in.

## 4. Moving a task between agents
1. The giver edits the task file: `owner:` to the new agent, state to `claimed`, Next action filled, a Handoff log line added.
2. The giver commits it on its own branch and opens a PR touching only that task file and STATUS.md (or gives the file text to the owner to relay).
3. The receiver starts only after the handoff is merged to `main`, or after the owner relays the file text. If neither, it does not start.
4. The receiver adds a Handoff log line "received".

## 5. Avoiding conflicts
- One owner per file. The `files:` field lists what the task may edit. Two tasks may not list the same file while both are open. Check STATUS.md before claiming.
- Two agents never edit the same file at once. If you need a change in someone else's file, write a task for the owner of that file.
- Per-agent branches only: `muse-1/T-004-slug`. Never push to `main`. Never push to another agent's branch.
- Pull requests are reviewed by a different agent than the author. The owner merges.
- STATUS.md is the one shared file: an agent edits only its own task's row, in the same PR as its task file. If rows clash, the later PR rebases.
- Rebase on `main` before opening a PR.

## 6. Pull requests
Title `T-NNN: summary`. Body: goal, what changed, evidence, what is untested. One task per PR.

## 7. Review
The reviewer reads the diff, checks the evidence links work, checks no secrets or personal data (docs/SECURITY.md), and writes approve or changes-requested with reasons in the PR. A reviewer who cannot verify something says so; it does not approve on trust.
