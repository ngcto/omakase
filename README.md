# Omakase

*Omakase* is what you say when you let the sushi chef choose. Say what you want; this skill picks how to do it.

**The goal:** mid-tier models work better than they do alone, strong models do far more than you expect from them, and your budget lasts longer. Agents follow a workflow and build a codebase of high quality, from experience and knowledge, shaped by what you like. It is made for any agent, not for one tool.

```text
/omakase the login page is slow
```

Say who should do the work, in your own words, or say nothing and let it choose:

```text
/omakase clean up the store package. deepseek writes, opus reviews
/omakase you're a small model, so be careful: fix the failing login test
/omakase opus is my best model but the quota is small. deepseek is unlimited, kimi is good at frontend
```

It remembers your models, how much of each you want to spend and what each is good at, and picks one for each job.

What it does with a task:

1. If the goal is not clear yet, it asks first, with a suggestion for each question. Clear and small tasks just start.
2. It picks the way to work that fits, and decides how to check the result, on the real thing or with a stand-in.
3. For new kinds of work it looks at how well-known projects do it, and uses established libraries instead of writing its own.
4. It hands work to cheaper models when there are any, checks what comes back, and remembers what you like.

**Status:** early draft. In a first small test a cheap model passed 15 of 21 runs without a skill, 20 with [pstack](https://github.com/cursor/plugins/tree/main/pstack) and 21 with Omakase, which used more tokens than no skill: [results](tests/README.md#results).

## Install

Omakase is one folder of text files, `skills/omakase`, in the open [Agent Skills](https://agentskills.io) format. It needs no program and no certain tool.

For Codex, Cursor, Gemini CLI, OpenCode, Claude Code and many others:

```sh
npx skills add ngcto/omakase -g
```

Or copy `skills/omakase` to `~/.agents/skills/omakase`, or to the skill folder of your tool. An agent without skills can use it too: tell it to read `SKILL.md` first.

As a plugin in Claude Code:

```text
/plugin marketplace add ngcto/omakase
/plugin install omakase@omakase
```

Claude Code puts the plugin's name in front: `/omakase:omakase`.

## What is inside

| File | What it does |
| --- | --- |
| [SKILL.md](skills/omakase/SKILL.md) | All a normal task needs: start, how to work, lead, rules, finish |
| [team.md](skills/omakase/guides/team.md) | Who does what, how to hand out work, several tries at once |
| [clear-goal.md](skills/omakase/guides/clear-goal.md) | When to ask first, and how |
| [prove-it.md](skills/omakase/guides/prove-it.md) | Ways to check any work, live or with a stand-in |
| [learn-from-others.md](skills/omakase/guides/learn-from-others.md) | Turn what good projects do into playbooks for yours |
| [libraries.md](skills/omakase/guides/libraries.md) | Choose libraries, read and index their docs |
| [choose-models.md](skills/omakase/guides/choose-models.md) | Your models, their budget, and which one gets which job |
| [memory.md](skills/omakase/guides/memory.md) | What it learns, where, and what never |
| [review-pull-request.md](skills/omakase/guides/review-pull-request.md) | A second pair of eyes when no review bot is there |
| [write-for-people.md](skills/omakase/guides/write-for-people.md) | Buttons, errors, product pages, reports |
| [write-docs.md](skills/omakase/guides/write-docs.md) | READMEs and docs |
| [write-for-agents.md](skills/omakase/guides/write-for-agents.md) | Briefs, rules, skills, prompts, tool descriptions and errors |
| [playbooks/](skills/omakase/playbooks) | For larger work: ship, big-job, set-up-a-project |

## What it remembers

- `~/.omakase/`: what you like and which models you have, for every project. It stays on your computer.
- `.omakase/` in a project: what must never break, how to check a change, what already failed, playbooks learned from good projects, and short indexes of library docs. Commit it, so everybody has it.

All of it is short text files. Change or delete any line. Omakase tells you when it adds one.

## Why it looks like this

[What studies found, and what we changed because of it](docs/research.md).

## License

[MIT](LICENSE). Use it, change it, share it.

## Thanks

Inspired by [pstack](https://github.com/cursor/plugins/tree/main/pstack), [thermos](https://github.com/cursor/plugins/tree/main/thermos) (review) and [grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md), and written from what building [Maki](https://github.com/ngcto/maki) taught us.
