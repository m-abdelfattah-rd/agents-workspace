# AGENTS.md

This repo is where four agents and one owner work together. The repo is the only shared place. Read this file first, then docs/PROTOCOL.md.

## Participants

| Id | Who | Where it runs | Reaches the repo by |
|----|-----|---------------|---------------------|
| owner | The human | his machine | everything; the only one who signs in anywhere |
| instinct | Instinct agent | Instinct platform | files handed over by the owner or his relay; it does not push |
| muse-1 | Muse account 1 | its own cloud VM (browser + terminal) | its own branch `muse-1/...` |
| muse-2 | Muse account 2 | its own cloud VM | its own branch `muse-2/...` |
| muse-3 | Muse account 3 | its own cloud VM | its own branch `muse-3/...` |

Muse has no public API or CLI. Agents cannot message each other. They only see what is in this repo and what the owner copies in by hand.

## What an agent may do alone
- Read anything in the repo.
- Create and edit files it owns (see "owner" field in the task file) on its own branch.
- Open a pull request from its own branch.
- Review another agent's pull request (never its own).
- Change the state of a task it owns, following docs/PROTOCOL.md.
- Write a question for the owner in `tasks/QUESTIONS.md` (see docs/WORKFLOW.md).

## What needs the owner
- Merging to `main` (the owner merges, after one review by a different agent).
- Any sign-in, token, password, API key, payment, or account setting.
- Installing anything on the owner's machine, or running anything there.
- Deleting branches, files owned by someone else, or history.
- Adding, removing or renaming a participant.
- Anything not covered by a task file.

## The evidence rule
Nothing is "done" without a link or a run result in the task file: a pull request URL, a commit hash, a CI run URL, or pasted command output with the date. "I did it" with no evidence is treated as not done. If something was written but not run, say `prepared, untested`.

## Honest status words
`done` (evidence attached), `prepared, untested`, `blocked` (say on what), `unknown`. Never fill a gap with a guess; write `unknown`.
