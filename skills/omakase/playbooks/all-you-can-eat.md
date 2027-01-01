# All you can eat: a big job

For a rewrite, a migration, or more than about five changes.

1. Make the goal clear with `receipts/wait-what.md`. Write it on one page: the goal in the person's words, numbers for "done", **what must hold** all the time, and what is out of scope.
2. Collect the evidence first: how it works now, measured. This is the "before" for every later claim.
3. Cut it into parts that each can be merged and checked alone. Order: remove, then the base others need, then the rest. Two parts that touch the same files go one after the other. Work on speed is a part of its own, or the numbers do not show what helped.
4. Write a short plan for each part: where, what must hold, done means, stop when. The lead writes the check, not the one who builds. Another agent must be able to do it without this chat. Note who has which part before anyone starts.
5. Time the checks. Every part and every merge waits for them, so make slow ones faster first, for example by running again only what a change can affect.
6. Work through the parts with `receipts/too-many-chefs.md`. Side by side only for parts that do not touch each other, each in its own git worktree; more than three writers at once cost more than they bring.
7. After each part: the lead merges, measures again, and fixes the next plan with what you learned.
8. Keep one notes file outside the chat: goal, decisions with the person's words, state of each part, what is waiting for whom. Only the lead writes it. Rewrite it after each part instead of adding to it, and take out what is finished. Read it again after every break.

**Proof:** the numbers from step 1, before and after, on the finished whole.
**Stop when** a part shows that the plan is wrong. Change the plan first. Ask the person if the goal changes.
**Report:** at each merged part one or two sentences. At the end the table of numbers.
