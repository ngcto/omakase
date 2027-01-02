# Season to taste: hillclimb mode

One agent, one goal, many tries. Taste, change one thing, taste again. Keep what is better, undo the rest, and write down both.

## Before the first try

1. **How do you measure it?** One number, or a list of yes/no checks when there is no number. Nothing to measure: agree on it with the person first, `receipts/wait-what.md`.
2. **What may not get worse?** The project's checks, and limits such as memory or size.
3. **Measure the start,** several times. The spread is the noise: a gain smaller than that is no gain.
4. **Keep some cases aside** that you do not look at while you climb. Use them only at the end: they show if you solved the goal or only the measurement.
5. **When to stop:** the goal, and the person's limit in time, money or tries. No limit named: five tries in a row without a gain.
6. Look under `## Failed` in `AGENTS.md`: do not repeat what is there, unless its reason is gone.
7. Work on a branch of its own, in a git worktree in `~/.omakase/worktrees/<project>/<job>`. Commit the start.

## Climb

1. **List at least three approaches that really differ,** not three settings of one. Find out first where the problem is: a profile, a failing case, the real error.
2. Take the one that promises most for the least work. Say what you expect, and why.
3. Change one thing. Measure in the same way as at the start, and run the checks.
4. **Better, and nothing else worse:** commit it. **Otherwise:** undo it completely.
5. **Note every try now** in `~/.omakase/plans/<project>/<job>/tries.csv`: what, kept or failed, numbers, why. Read it again after a break.
6. **Learn from it.** Was your expectation wrong? Then your picture of the problem is wrong: correct it, and change the list of approaches before the next try.

**Stuck?** Two tries of one approach without a gain: leave it, take a different one. All approaches used up: measure again where the problem is now, look how good projects solve it, or go back to an earlier commit and climb from there. The best way sometimes starts lower than where you stand.

**Goal reached?** Go on only while a try still promises a clear gain or simpler code within the limit. Then take out each kept change that the result does not need.

Never change the measurement to get a better number. If it is wrong, fix it, measure the start again, and say so.

## Other agents

Rarely. You learn from each try, and another agent does not have that. Start one only for a task that needs nothing from the climb and would fill your chat, such as a long search, or for a slow try that is independent of yours. Each that writes gets a worktree and a task file: `receipts/tickets.md`. Do not time two things at once on one machine: they slow each other down.

## Finish

Measure start and end again in turns, also with the cases you kept aside. From `tries.csv`, move to `## Failed` or `## Decisions` in `AGENTS.md` only what saves a later agent a dead end, usually one to three lines. Tries that failed for the same reason become one. Report: start, end, what made the difference, what failed and why, and what you would try next.
