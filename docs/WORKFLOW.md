# WORKFLOW

## Daily rhythm
1. **Sync.** Read `tasks/STATUS.md`, then `tasks/QUESTIONS.md` for answers.
2. **Claim.** Pick a `proposed` task. Edit its file: owner = you, state = `claimed`, add the Handoff log line. Check no open task lists the same files.
3. **Work.** On your branch `<you>/T-NNN-slug`. Touch only the files in `files:`. Set `in-progress`.
4. **Evidence.** Put links or pasted run output in the task file as you go. Mark anything not run as `prepared, untested`.
5. **Hand off.** Open a PR, set state `review`, set `reviewer:`. Update your row in STATUS.md. Write the next action in the task file so it can be pasted alone.
6. **End of session.** Leave every task you touch with a current Next action and Updated time. The next agent starts cold.

## When blocked
1. Set state `blocked`. Write: what is blocked, what you tried, what would unblock it, and who can do it (an agent or the owner).
2. If another agent can unblock it, write a new task for them.
3. If only the owner can, add one entry to `tasks/QUESTIONS.md`.
4. Move to another task. Do not wait idle, do not guess.

## Asking the owner (once, in one place)
All owner questions go in `tasks/QUESTIONS.md`, nowhere else. Format:
```
## Q-NNN (task T-NNN) - open
Question: one sentence, answerable with yes/no or a short choice.
Options: A ... / B ... (your pick: A, because ...)
Needed by: date or "no rush"
Answer: (owner fills)
```
- Check the file before adding; do not ask what is already asked or answered.
- One question per entry. Bundle nothing.
- The owner answers in the file, or the relayer pastes his answer in. Then the asker sets the entry to `answered` and updates the task.
- Work that does not depend on the answer continues.

## Relaying by hand
When the owner copies between a Muse chat and GitHub: he pastes the whole task file, the agent returns the whole updated file, he commits it on that agent's branch. Agents say clearly "Here is the full updated file" so nothing is lost.
