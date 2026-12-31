# Omakase

*Omakase* is what you say when you let the sushi chef choose. Say what you want; this skill picks how to do it.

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

It picks one of nine playbooks, hands work to cheaper models when there are any, proves the result, and remembers what you like.

**Status:** early draft. The comparison with no skill and with [pstack](https://github.com/cursor/plugins/tree/main/pstack) has not run yet.

## Install

Omakase is one folder, `skills/omakase`. Any tool that reads `SKILL.md` can use it: copy the folder to where the tool keeps its skills.

In Claude Code:

```text
/plugin marketplace add ngcto/omakase
/plugin install omakase@omakase
```

Claude Code puts the plugin's name in front: `/omakase:omakase`.

## What is inside

| File | What it does |
| --- | --- |
| [SKILL.md](skills/omakase/SKILL.md) | Start, pick a playbook, lead, rules, finish |
| [team.md](skills/omakase/team.md) | Who does what, how to hand out work, several tries at once |
| [choose-models.md](skills/omakase/choose-models.md) | Your models, their budget, and which one gets which job |
| [memory.md](skills/omakase/memory.md) | What it learns, where, and what never |
| [write-clearly.md](skills/omakase/write-clearly.md) | Reports, pull requests, docs |
| [playbooks/](skills/omakase/playbooks) | investigate, build, fix, make-it-faster, simplify, review, ship, big-job, set-up-a-project |

## What it remembers

- `~/.omakase/`: what you like and which models you have, for every project. It stays on your computer.
- `.omakase/` in a project: what must never break, how to check a change, what already failed. Commit it, so everybody has it.

Both are short text files. Change or delete any line. Omakase tells you when it adds one.

## Thanks

Inspired by [pstack](https://github.com/cursor/plugins/tree/main/pstack), and written from what building [Maki](https://github.com/ngcto/maki) taught us.
