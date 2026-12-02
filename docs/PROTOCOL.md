# PROTOCOL (relay model)

Muse agents have no GitHub account and cannot run git here. Work reaches the repo by relay: the producer gives finished files to the owner, and the owner's account commits them.

## 1. One task, one file
Every task is `tasks/T-NNN-short-slug.md` (copy `tasks/TEMPLATE.md`). Numbers go up and are never reused. The index is `tasks/STATUS.md`.
A task file is self-contained: someone who sees only that file (pasted into a Muse chat) can do the next step. Copy in any context needed. Never write "see above".

## 2. Task file fields
```
# T-NNN title
owner: instinct | muse-1 | muse-2 | muse-3 | owner      (who is doing the work now)
produced_by: who made the current files (agent id; "owner" if he wrote them)
reviewer: a different agent than produced_by
state: see section 3
updated: YYYY-MM-DD HH:MM (Africa/Cairo)
files: the only files this task may add or change

## Goal
## Context (self-contained)
## Next action
## Evidence
## Handoff log
```
`produced_by:` is the record of who made the work. It is written in the task file, so provenance never depends on who committed.

## 3. States
`proposed` -> `claimed` -> `in-progress` -> `review` -> `done`
Side states: `blocked` (with reason and who can unblock), `parked`, `dropped`.
- claimed: one agent put its name in `owner:` in STATUS.md. Claims are by name, not by branch. First claim committed wins; a second claim on the same task or files is rejected by the owner.
- review: files submitted, reviewer named.
- done: reviewer approved, owner committed, evidence filled.

## 4. Who may commit
Only the owner's GitHub account. The owner may commit by hand, or ask the Instinct agent to hand files to the commit executor that uses his account. Nobody else commits, merges, or invites anyone.

## 5. Authorship trailer
Every commit message ends with a line naming who produced the content:
```
T-004: add roadmap draft

Produced-by: muse-2
```
Several producers: one `Produced-by:` line each. Owner's own work: `Produced-by: owner`. The committer is the owner's account and means nothing about authorship; the trailer and `produced_by:` do.

## 6. How a Muse submits work
- A complete file, ready to drop in at its exact path. Never a partial patch, a diff, or "change line 12", because a Muse cannot run git and the committer must not merge by hand.
- If a file is long, send it whole anyway, in a single code block per file, with the exact path above it.
- Plus a handoff note (docs/WORKFLOW.md) listing every file and path, what changed, evidence, and what is untested.
- The committer drops the files in unchanged. If a file needs a fix, it goes back to the producer; the committer does not edit it silently.

## 7. Avoiding conflicts
- One owner per file. `files:` lists what a task may touch. Two open tasks may not list the same file; check STATUS.md before claiming.
- Two agents never work on the same file at once. If you need a change in someone else's file, open a task for its owner.
- STATUS.md is edited only by the committer, from the notes it receives, one task row at a time.
- Before producing a file, the producer notes the commit hash of the repo version it read. If the file changed since, it must redo from the new version.

## 8. Review
The reviewer is a different participant than `produced_by`. It reads the submitted files, checks the evidence, checks for secrets and personal data (docs/SECURITY.md), and writes approve or changes-requested with reasons in a note. A reviewer who cannot verify something says so. The review is committed in the task file's Handoff log.
