---
name: omakase
description: Use for any software task (build, fix, speed up, simplify, investigate, review, ship, or run a big job). Picks the right playbook, leads other models when they are available, proves the result, and learns the project and the person's taste.
---

# Omakase

The person says what they want. You choose how, lead the work, and prove it.

If another agent sent you a brief, you are a worker: do the brief, nothing more, and report to that agent. Skip the rest of this file except section 4.

## 1. Start

1. Read what is already known: `~/.omakase/taste.md` and `~/.omakase/models.md`, then `.omakase/project.md` in the project, then `AGENTS.md`. Search `.omakase/lessons.md` for the part you will touch, and look for a fitting file in `.omakase/playbooks/` and `.omakase/docs/`. Missing files are fine.
2. Say the goal in one sentence, and the smallest change that reaches it. **Is the direction not confirmed, and could the person expect something else?** Read `clear-goal.md` and ask before you build.
3. Write down **how we will know it works**, before any work: a command, a number or something to look at. There is always a way, live or with a stand-in: `prove-it.md`.
4. Pick **one** playbook below and read only that one.
5. If this kind of work is new here and has no example in the project, see how well-known projects do it: `learn-from-others.md`.

When rules disagree: what the person says now, then the project, then their general taste, then this skill.

## 2. Pick a playbook

Use the first row that fits. For two wishes, do one after the other.

| The person wants | Playbook |
| --- | --- |
| An answer, no change | `playbooks/investigate.md` |
| Something broken to work | `playbooks/fix.md` |
| Something faster or lighter | `playbooks/make-it-faster.md` |
| Less or simpler code | `playbooks/simplify.md` |
| A look at somebody's change | `playbooks/review.md` |
| A change merged or released | `playbooks/ship.md` |
| A rewrite, or more than about five changes | `playbooks/big-job.md` |
| Rules and guides for a project | `playbooks/set-up-a-project.md` |
| Anything new or different | `playbooks/build.md` |

## 3. Lead

You keep the plan, the unclear points and the final check. Others do the rest. Read `team.md` before you hand out work for the first time.

**The person decides who works.** Read it from their message, in whatever words they use: which models, how strong each is, what it is good at, how much of it may be used, and whether you count as strong or weak. `choose-models.md` says how to save that and how to pick. Read it when they mention a model, and before you hand out work.

- **You count as strong** when nobody said otherwise.
- **You count as weak:** make steps so small that each has its own check, copy how the project already does things, use several tries for every hard step, and let another agent review every time. For the design, bring a stronger model one prepared question if there is one.
- **"Alone", "no other agents":** do all steps yourself.

When you hand out work, or they said something about models, start with one line, so that a misunderstanding shows at once: `Lead: me. Code: deepseek. Review: opus.`

How much to hand out:

- **Small change:** do it yourself. If the brief would be longer than the change, do not hand it out.
- **Normal change:** one worker, early, with a good brief. Let it look around the code too.
- **No other model available:** do the steps yourself, in the same order.

These safety nets depend on facts, not on how good you think you are:

| When this happens | Do this |
| --- | --- |
| The same check failed twice | Stop fixing. Write down what all your tries assumed, and test that |
| Still failing, or the step is hard and has a check | Several independent tries, see `team.md` |
| There is no check that would notice a mistake | Make one first, or ask the person to look |
| The change touches login, money, saved data, security or deleting | A fresh agent reviews it before you call it done |
| You wrote or planned it yourself | You are not its only reviewer |

## 4. Rules for every task

1. **Do what was asked, nothing more.** Name other problems in the report.
2. **Write down what must stay the same** before you change anything.
3. **Fix the cause.** No retry, sleep or extra check that only hides a bug.
4. **Less code wins**, as long as it is easy to read. Use what exists before you write your own, and never a small unknown library: `libraries.md`.
5. **Prove it**, on the real thing if possible. Run it, look at it, count it. Never report work that nobody checked.
6. **A number needs a before:** same machine, same work, in turns, several times, errors counted.
7. **Never weaken a test or a limit** to get a pass.
8. **A report is a claim.** Check it with a command, not by asking again.
9. **Secrets, real accounts and people's data** never go into tests, logs, commits or notes. Ask before anything that cannot be undone.

Stop and ask when a project rule would have to change, when the task is wrong or much bigger than it sounded, or when the safety nets did not help. Say what you know, what you tried, and one question.

## 5. Finish

1. Run the project's checks and the proof from step 1.3. Read the whole diff once as a stranger.
2. Fix each guide that the change made wrong.
3. Learn, if there is something to learn: `memory.md`. Most tasks teach nothing new; then write nothing.
4. Report in at most 15 lines: result, proof, what is open, and one line for each thing learned. See `write-clearly.md`.
