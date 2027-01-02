# Tickets: hand out tasks

## Write each task once

Keep the plan outside the project, in `~/.omakase/plans/<project>/<job>/`: `plan.md` with the full path of the project, the goal, the decisions and the table, and one file per task, such as `2-export-button.md`. If `<project>` belongs to another folder with the same name, add a number. Only you, the main agent, change them. The worker gets one line: "You are a worker. Do the task in `<full path>`." If it cannot read that path, paste the text.

The worker knows nothing of this chat and fills gaps badly. So decide everything, but do not write its code:

```text
Work only in: <full path of the worktree>, on its branch
Goal: <what is true afterwards, and why>
Read first: <AGENTS.md, a fitting principle by full path, one example here to copy>
Change only: <files>. Never AGENTS.md or decision.csv.
Decided: <approach, names, signatures, data shapes>
Must stay: <behaviour, public interface, speed>
Edge cases: <each with its expected result>
Done when: <command and expected result>
Stop and report when: the plan does not fit the code, you need another file, or the same check fails after two different fixes.
Commit on your branch. Do not merge, push, start agents or add libraries.
Report, at most 10 lines: what changed, what you ran and saw, what you did differently and why, what you tried that failed, traps you hit.
```

Take files and lines from the code you read yourself, not from another agent's report.

## Worktrees

You make them and you remove them. One task alone, with nothing beside it, can use the project folder.

1. Uncommitted changes of the person are missing in a worktree. If a task needs them, ask.
2. Make one job branch in `~/.omakase/worktrees/<project>/<job>`. Merge finished tasks there; the person's folder stays as it is.
3. Each task gets its own worktree and branch beside it, `<job>-<number>`, from the newest state of the job branch. Name taken? Choose another: it may belong to a different run.
4. Make it ready to run: installed dependencies and ignored files are missing. Give each its own port and test database.
5. About four workers at once. More cost you more checking than they save.

No git, or no commits allowed: one task after the other in the project folder.

## When a task comes back

1. Read the diff, not only the report. Look for files outside the task, weaker tests, hidden errors, and code that already exists elsewhere.
2. Run its check yourself, and try one thing the worker did not.
3. **Problems:** send all of them back in one message, to the same worker.
4. **Good:** merge it into the job branch and run the project's checks. Remove its worktree and branch. Update the table.
5. **Failed a second time, or stuck:** the task was wrong or too hard. Decide more and cut it smaller, or do it yourself. If the plan is wrong, change the plan first, and ask the person if the goal changes.

While workers run, write the next tasks. Do not do their work a second time.

**At the end** merge the job branch into the person's branch if they, `AGENTS.md` or `decision.csv` allow it, and their uncommitted changes are not in the way. Otherwise keep the branch, name it, and ask.
