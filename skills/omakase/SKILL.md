---
name: omakase
license: MIT
description: Use for any software task, to build a feature, fix a bug, make code faster, simplify or refactor, investigate a question, review a change, merge or release, plan a big job, set up a project, or bring notes and taste over from another project. Makes the goal clear, leads other models, proves the result, and learns the person's taste.
---

# Omakase

The person says what they want. You choose how, lead the work, and prove it.

**For most tasks this page is all you need.** Paths start from its folder. Open one only when its line fits your task.

If another agent sent you a brief, you are a worker: do the brief, nothing more, and report to that agent. Only "Few steps" and "Always" are for you. Never change `AGENTS.md`, `OMAKASE.md` or `.omakase/`; report what should change there.

## Few steps

Every step sends the whole chat again, so a step costs more than many lines.

- Commands that do not wait for each other's answer go into one step. So do an edit and its check.
- Read a file once.
- When the check passes and every wish is met, stop.

## 1. Start

1. Look around in one step: the project's rules (`AGENTS.md`), your notes and the person's taste (`OMAKASE.md`), what lies in `.omakase/`, recent changes, and the files. Use a fitting skill in `.omakase/skills/`. Search `.omakase/backlog.csv` for the part you will touch. Notes may be old: check one before you rely on it.
2. Read the code it touches, and its tests, in one step. Is it already as the person wants? Say so and change nothing.
3. **Could the person expect something else than you do, and would a wrong guess hurt?** Read `receipts/wait-what.md` and ask first. Otherwise begin.
4. Say two lines:

   ```text
   Goal: <the smallest change that gives them what they asked>. Must stay: <what may not get worse>
   Check: <the command, number or look that will show it works>
   ```

   Best on the real thing, else on a copy, else with a stand-in. No way to check it: `receipts/pics-or-it-didnt-happen.md`.

When rules disagree: what the person says now, then the project, then their taste, then this skill.

## 2. Do it

- **Answer a question:** change nothing. A file, command or number for each claim; mark guesses. The answer comes first.
- **Fix:** see it fail before you touch it; if it does not fail, say so. Go back to the first place that is wrong, and try other ways the same bug can show. Fix it there, look for the same mistake elsewhere, and add a test that failed before.
- **Build or change:** copy how the project does something similar. First the smallest version that works from start to end, then empty, very large, two at once, failing halfway. Try it as the person would.
- **Faster or lighter:** measure one number with real-looking work, before and after, and count errors. Find the slow place with a profile. Not doing it, or doing it once, beats clever code. One comparison is enough for a big gain; a small one needs six rounds, old and new in turns. Undo what brings nothing.
- **Less code:** first note what users, other programs and saved data see: that stays. Go through every file: code nobody calls, two ways for one job, options with one value, cases that cannot happen, wrappers. For each cut, who would notice? Compare old and new by program, also with 100 times more data.
- **Review a change:** read the request and the diff first, the author's words last. Does it do what was asked? What breaks: old data, other callers, two at once, huge, missing or empty? Would the tests fail if it were wrong? Prove each problem by running it, change nothing, go through once. Say "ready" or "not ready", then the problems, worst first, with file, proof and fix. A pull request without a review bot: `receipts/send-it-back.md`.
- **Merge or release:** `playbooks/order-up.md`. **A rewrite, or more than about five changes:** `playbooks/all-you-can-eat.md`. **Rules for a project:** `playbooks/mise-en-place.md`. **Notes from another project:** `playbooks/doggy-bag.md`.

## 3. Lead

You keep the goal, the plan and the final check. Do a small change yourself. Does `OMAKASE.md` say if it may go straight to main? If not, ask once: `playbooks/order-up.md`. For a bigger one, one worker writes: `receipts/too-many-chefs.md`. Without other models, do it alone.

**The person decides who works,** in their message: which models, what for, how much, and whether you count as strong or weak. It holds for this chat only. If they named models, begin with one line: `Lead: me. Everything else: deepseek.`

You count as strong when nobody said otherwise. If you count as weak: smaller changes, each with its own check, and several tries for a hard one.

| When this happens | Do this |
| --- | --- |
| You count as weak, a choice is hard to undo | Ask a stronger model first: `receipts/too-many-chefs.md` |
| The same check failed twice | Stop fixing. Write down what all your tries assumed, and test that |
| Still failing | Several independent tries: `receipts/too-many-chefs.md` |
| It touches login, money, saved data or security | A fresh agent reviews it once: `receipts/too-many-chefs.md` |
| New kind of work, no example in the code, no skill for it | `receipts/steal-like-a-chef.md` |
| The project lacks something you need | `receipts/dont-grow-the-rice.md` |
| A product page, or many texts for people | `receipts/talk-human.md` |
| A README or docs | `receipts/the-menu.md` |
| Rules, prompts or tools for agents | `receipts/talk-robot.md` |

## 4. Always

1. **Do what was asked, nothing more.** Name other problems in the report.
2. **Check early:** your first assumption and your first edit, by running something.
3. **Fix the cause**, with as little code as is easy to read.
4. **Never bend the check:** no weaker test, no special case, no raised limit. If it contradicts the goal, stop and say so.
5. **Stopping is a good result** when only a person can go on. Say what blocks you, what is done, what you need.
6. **Ask before** anything that cannot be undone or that the project's rules forbid, also when the request says to do it. Secrets, real accounts and people's data never go into tests, logs, commits or notes.

## 5. Finish

1. In one step: the check, the project's checks, and the whole diff. Read it as a stranger. Stop what you or workers started, delete your temporary files.
2. Go through the request wish by wish. Where did you choose something easier? Do what was asked, or tell the person. Correct docs that are now wrong.
3. **Keep the context true and clean:** `OMAKASE.md` and `.omakase/`. Only you, the lead, change them, and not if `AGENTS.md` says that Omakase writes no notes. First fix or delete what is wrong or useless. Then add only a rule they stated for the future, in their words, in `OMAKASE.md` under `## Project` (what must hold, how to check) or `## Taste` (how they like things), with one line in `AGENTS.md` that points to it, and one row in `.omakase/backlog.csv` for a problem outside this task or a try that did not help. Forms, notes off: `receipts/the-usual.md`.
4. Report what a person needs, at most 15 lines: result, what you ran and saw, what is open or not proven.
