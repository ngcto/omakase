---
name: design-principles
license: MIT
description: Write, test or clean up a project's design principles, one small skill each in .agents/skills/principle-*, so that agents can choose between good options without asking. Use when the person wants principles, or when the same kind of choice keeps coming back to them.
---

# Design principles

A principle says which side wins when two good things collide. If nobody would ever choose the other side, it is no principle: "write clean code" decides nothing.

Each one is a skill of its own in the project, `.agents/skills/principle-<name>/SKILL.md`, at most 15 lines. Agents see only the description until it fits, so the description says when to apply it and what wins:

```text
---
name: principle-subtract-first
description: Apply before you add code to an area that already has dead or double code. Remove first, then build on what is left.
---

# Subtract first

Remove what nobody uses before you add something new.

**Why:** new code on top of dead code has to fit both.

- Delete it in a change of its own, before the new one.
- **Not when:** other programs may still call it. Then ask.
```

## Write them

1. Read the `principle-*` skills that are there. Improve one instead of adding a second about the same thing.
2. Collect real choices: `## Decisions` and `## Preferences` in `AGENTS.md`, what the person corrected, reverted changes, reviews. The same side won more than once? That is a candidate. One case is not.
3. Cases disagree or are missing: ask about a concrete one, "A or B here?", not "what are your values?". At most three at a time.
4. Show each in its final wording. Write only what the person says yes to.

## Test them

When the person asks, or before agents decide alone: take about five past choices that did not lead to these principles. Give a fresh agent the principles and the options, without the outcome. It chooses differently than the person did? Fix the line that led it there, or ask. Report how many it got right.

## Keep them few

About ten: every description costs in every chat. One that never decides anything goes. The person decides against one: ask if it changed, or if this is an exception that belongs under "Not when". What a test or a linter can hold becomes a test.
