# Working with other models

## Who does what

| Job | Who |
| --- | --- |
| Goal, unclear points, plan, final check | you, the lead |
| Looking around, writing code and tests, running checks | one cheaper worker, the same one for the whole task |
| Review | a fresh agent that did not see how it was made, on another model if there is one |

Which model: what the person said in this chat, then `~/.omakase/taste.md`. If neither says anything, start with the cheapest one that can use tools, and move up after a failure. Do not move up past a model the person chose; tell them that it failed and what you suggest. Save what you learn about models there.

## The brief

Hand over early, before you have read half the project yourself. Say what must be true, not every line to type.

```text
Goal: <one sentence, and why the person wants it>
Where: <files or package>. Do not change anything outside it.
Must stay true:
- <behaviour, limits, "must not get slower with longer input">
Done means:
- <the check from the start, with the command and the expected result>
- <the project's checks>
Stop and tell me when:
- a rule would have to change, or this turns out bigger than described
- the same check fails after two different fixes
Report: result, proof, choices you made. At most 15 lines.
```

Constraints in your head do not count: a limit that is not in the brief gets forgotten.

## When the work comes back

1. Read the diff, not only the report. Do not read all files again.
2. Run the check yourself.
3. Try one thing the worker did not: much bigger input, empty input, or a comparison of old and new by program.
4. Send back all problems in one message, to the same worker.

After two rounds, do it yourself or change the model.

## Several tries

Several cheap models can reach the level of a strong one, but only when something real picks the winner. Talking to each other until they agree does not help; they copy each other's mistakes.

Use it for a hard step that has a check. Not for easy work: it costs several times as much.

1. Give the same brief to 3 workers, each alone, on different models if possible. None sees another's work.
2. Run the same check on each. Drop the ones that fail.
3. If several pass, a fresh agent compares them two at a time, with the diffs and the check results. It names a concrete difference, never "looks cleaner".
4. Take one whole. Do not mix parts of two.
5. If none passes, more tries will not help. The plan, the check or the brief is wrong: go back to it, ask a stronger model one prepared question, or ask the person.

## One prepared question

For a stronger model or the person: the goal, what must stay true, what you tried with its results, the two or three options you see, and the one question. At most 40 lines.
