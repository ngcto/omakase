# Too many chefs: working with other models

## Who does what

| Job | Who |
| --- | --- |
| Goal, unclear points, plan, final check | you, the lead |
| Looking around, collecting facts | cheap models are good at this, also several side by side, each with its own question |
| Writing code and tests, running checks | **one** worker for the whole change. Several writers on connected code make a result that does not fit together |
| Review | a fresh agent that did not see how it was made. Once, with proof for each problem. Not a much weaker model than the one that wrote it |

## Which model

1. What the person said wins: "you orchestrate, spawn deepseek for other tasks" means that you plan and check, and deepseek does all the rest.
2. Nothing said: a cheap model that can use tools gets everything with a clear brief. Design, unclear and risky work stays with a strong one.
3. A model they called scarce or expensive: only for design, a step that failed twice, and the last review of something risky.
4. A named model is not available: say which one you would use instead before you go on.
5. It failed twice at the same job: give the job to a stronger one, or suggest that when the person chose the model.

Medium effort is enough for most work. Give a new worker a brief instead of switching the model inside a chat.

## The brief

Hand over early, before you have read half the project yourself. Say what must be true, not every line to type.

```text
Goal: <what the person confirmed, and why they want it>
Read first: <AGENTS.md, OMAKASE.md, and the fitting file in .omakase/skills or .omakase/docs>
Where: <files or package>. Do not change anything outside it, and never AGENTS.md, OMAKASE.md or .omakase/.
Must stay true:
- <behaviour, limits, "must not get slower with longer input">
Done means:
- <the check from the start, with the command and the expected result>
- <the project's checks>
- nothing you started still runs, and your temporary files are gone
Stop and tell me when:
- a rule would have to change, or this turns out bigger than described
- a test contradicts the goal, or something outside your reach blocks you
- the same check fails after two different fixes
Stopping with a good reason counts as done.
Report: result, what you ran and saw, where you did something else than asked and why, what should change in the notes. At most 15 lines.
```

Constraints in your head do not count: a limit that is not in the brief gets forgotten. More on wording: `receipts/talk-robot.md`.

## Side by side: one git worktree each

Two or more agents that write at the same time never share a folder: they overwrite each other, and their checks see half-done work. One worker alone needs no worktree.

1. Commit what the others build on first. A worktree holds only what is committed: if the task needs the person's uncommitted changes, ask.
2. Make one worktree with its own branch for each worker, all from the same commit, in `~/.omakase/worktrees/<project>/<task>`. If that name is taken, choose another: it may belong to a different run.
3. Make each ready to run: installed dependencies and ignored files are missing there. Give each its own port and test database.
4. Write the full path of the worktree into "Where" of the brief, and say that every read, edit and command happens there. The worker commits on its own branch only, and never merges or pushes.
5. Check each branch in its worktree. Then the lead merges one after the other into a working branch, and runs the checks after each. A conflict that is not obvious goes back to its worker, on top of the new state.
6. Remove the worktree and its branch when its work is merged or dropped. Look for uncommitted work in it first.

No git, or no commits allowed: work one after the other.

## When the work comes back

1. Read the diff, not only the report. Do not read all files again.
2. Run the check yourself.
3. Try one thing the worker did not: much bigger input, empty input, or a comparison of old and new by program.
4. Send back all problems in one message, to the same worker.
5. Changes to the notes are yours alone. Undo a worker's, check what the report suggests, and write what passes (`receipts/the-usual.md`).

After two rounds, do it yourself or change the model.

## Several tries

Several cheap models can reach the level of a strong one, but only when something real picks the winner. Talking to each other until they agree does not help; they copy each other's mistakes.

Use it for a hard step that has a check. Not for easy work: it costs several times as much.

1. Give the same brief to 3 workers, each alone in its own worktree, on different models if possible. None sees another's work.
2. Run the same check on each. Drop the ones that fail.
3. If several pass, a fresh agent compares them two at a time, with the diffs and the check results. It names a concrete difference, never "looks cleaner".
4. Take one whole. Do not mix parts of two.
5. If none passes, more tries will not help. The plan, the check or the brief is wrong: go back to it, ask a stronger model one prepared question, or ask the person.

## One prepared question

For a stronger model or the person. Two moments are worth it:

- **Before a choice that is hard to undo,** when you count as weak and the person named a stronger model: the shape of saved data, a public API, the architecture, login or money. Ask when you have a plan and know the options, before you build. Once for the whole plan, not for each file.
- **When you are stuck,** and several tries did not help.

No stronger model there? For a choice that is hard to undo, ask the person.

```text
They asked: <the person's own words, also what they corrected later>
Must stay true: <limits>
Tried or found: <what, with the real error or output, not your summary. No secrets>
Options: <two or three, which one you would take, and why>
Question: <one>
Look at the code yourself. Change nothing.
Answer: go, go with changes, or stop. Then why, what to do, what I missed, and what you checked and what you only guess.
```

At most 40 lines. The answer is advice, and you still decide:

- **Go with changes:** make them, except where they go against the person's words or something you proved.
- **Stop:** do not build that plan. Make a new one, or ask the person.
- It is wrong about the code? Show the proof once. No more than one follow-up.

Tell the person in one line what it said and what you did with it.
