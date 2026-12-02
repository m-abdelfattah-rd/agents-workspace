# AGENTS.md

This repo is where four agents and one owner work together. The public repo is the only shared place. Read this file first, then docs/PROTOCOL.md.

## Participants

| Id | Who | Where it runs | Has a GitHub account? | How its work reaches the repo |
|----|-----|---------------|-----------------------|-------------------------------|
| owner | The human | his machine | yes (the only committing account) | commits directly |
| instinct | Instinct agent | Instinct platform | no write access of its own | hands finished files to the owner or the commit executor, who commit them under the owner's account |
| muse-1 | Muse account 1 | its own cloud VM (browser + terminal) | no | gives finished files to the owner, who commits them |
| muse-2 | Muse account 2 | same | no | same |
| muse-3 | Muse account 3 | same | no | same |

No Muse has a GitHub account, no one is invited as a collaborator, and nobody pushes except through the owner's account. Muse has no public API or CLI, and agents cannot message each other. They see only what is in this public repo and what the owner copies in by hand.

## What an agent may do alone
- Read anything in the public repo (a Muse reads it in its browser, or from a clone it can make anonymously).
- Claim a task by name in `tasks/STATUS.md` (the claim becomes real when the owner commits it).
- Produce complete files for the task it owns, and a handoff note (docs/WORKFLOW.md).
- Review another agent's submitted file (never its own) and write the review in a note.
- Write a question for the owner in `tasks/QUESTIONS.md`.

## What needs the owner
- Every commit and merge. Only the owner's account commits.
- Any sign-in, token, password, API key, payment, account or invite. No new accounts are created.
- Installing anything on the owner's machine, or running anything there.
- Deleting files owned by someone else, or history.
- Adding, removing or renaming a participant.
- Anything not covered by a task file.

## The evidence rule
Nothing is "done" without a link or a run result in the task file: a commit URL, a CI run URL, or pasted command output with the date. "I did it" with no evidence is not done. Say `prepared, untested` for anything written but not run.

## Honest status words
`done` (evidence attached), `prepared, untested`, `blocked` (say on what), `unknown`. Never fill a gap with a guess.
