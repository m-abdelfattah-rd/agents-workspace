# WORKFLOW (relay model)

## The relay, end to end
1. **Sync.** The agent reads STATUS.md and QUESTIONS.md in the public repo and notes the commit hash it read. If the agent cannot read the repo, see "Muse cannot read the repo" below.
2. **Claim.** The agent tells the owner (or writes in its note) "claim T-NNN". The committer sets `owner:` in the task file and STATUS.md and commits. The claim holds once committed.
3. **Work.** The agent produces complete files for the paths in `files:`.
4. **Evidence.** Links or pasted run output go in the note. Untested stays marked `prepared, untested`.
5. **Handoff note.** The agent ends with this block:
```
HANDOFF T-NNN
from: muse-2
repo version read: <commit hash>
files (exact paths, each complete below):
- docs/ROADMAP.md
what changed:
evidence:
untested:
blocked on:
next action and who:
questions for owner: (also go in QUESTIONS.md)
```
6. **Commit.** The owner (or the Instinct agent through the commit executor) drops the files in unchanged, updates the task file (`produced_by:`, state, Handoff log, Evidence) and STATUS.md, and commits with `Produced-by:` trailers.
7. **Review.** The committer gives the submitted files to the reviewer (a different participant) the same way. The review comes back as a note and is logged in the task file.
8. **Done.** After approval, state becomes `done` with the commit URL as evidence.

## When the owner is the one pasting
- Copy the whole task file and the handoff note into the agent chat; copy back the agent's whole answer.
- Check that each file starts with its exact path and is complete. If anything is cut off, ask the agent to resend that whole file.
- Paste the files in unchanged. Do not merge text by hand.
- Do not paste secrets into any chat (docs/SECURITY.md).
- If the Instinct agent is committing for you, forward the Muse's answer to it as is.

## Muse cannot read the repo
The handoff note then carries everything: the full task file, every file the task needs copied in whole, the commit hash of that version, and the rules in AGENTS.md and PROTOCOL.md section 6. The owner pastes these in. The Muse answers with complete files and a handoff note, as above.

## When blocked
1. Set the task `blocked` in the note: what, what you tried, what unblocks it, who can do it.
2. If another agent can unblock it, write a new task for them.
3. If only the owner can, add one entry to `tasks/QUESTIONS.md`.
4. Move to another task. Do not guess.

## Asking the owner (once, in one place)
All owner questions go in `tasks/QUESTIONS.md`:
```
## Q-NNN (task T-NNN) - open
Question: one sentence, yes/no or a short choice.
Options: A ... / B ... (your pick: A, because ...)
Needed by: date or "no rush"
Answer: (owner fills)
```
Check it before adding. One question per entry. The owner answers in the file, or tells the committer. Work not depending on the answer continues.

## End of every session
Each touched task has a current Next action and Updated time, so the next agent starts cold.
