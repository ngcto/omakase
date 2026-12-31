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
/omakase you orchestrate. spawn deepseek for everything else
```

That counts for the chat you write it in. Nothing about your models is saved.

What it does with a task:

1. If the goal is not clear yet, it asks first, with a suggestion for each question. Clear and small tasks just start.
2. It picks the way to work that fits, and decides how to check the result, on the real thing or with a stand-in.
3. For new kinds of work it looks at how well-known projects do it, and uses established libraries instead of writing its own.
4. It hands work to cheaper models when there are any, checks what comes back, and remembers what you like.

**Status:** early draft.

## Install

Omakase is one folder of text files, `skills/omakase`, in the open [Agent Skills](https://agentskills.io) format. It needs no program and no certain tool.

**Let your agent do it.** Paste this into the agent you use:

```text
Install the "omakase" skill for me, for all my projects:
https://github.com/ngcto/omakase

1. If it is already installed, update it. Do not add a second copy.
2. If not, and your tool can install plugins from a marketplace,
   add the marketplace ngcto/omakase and install omakase@omakase.
3. Otherwise copy the whole folder skills/omakase from the repository
   into your tool's global skills folder. If you do not know that folder,
   look it up in your tool's docs. Do not guess.
4. If your tool has no skills, copy the folder to ~/.agents/skills/omakase
   and show me the line to add to my global rules, so that you read its
   SKILL.md before a software task. Add it only when I say yes.

Check that SKILL.md, receipts/ and playbooks/ are there, and that your tool
lists the skill, if it can. Change nothing else, and do not start using it.
Then tell me where it is, what I type to call it in this tool, and if I
need a new chat first. If a step fails, stop and show me the error.
```

**Or do it yourself.** For Codex, Cursor, Gemini CLI, OpenCode, Claude Code and many others:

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
| [too-many-chefs.md](skills/omakase/receipts/too-many-chefs.md) | Who does what, which model, how to hand out work, several tries at once |
| [wait-what.md](skills/omakase/receipts/wait-what.md) | When to ask first, and how |
| [pics-or-it-didnt-happen.md](skills/omakase/receipts/pics-or-it-didnt-happen.md) | Ways to check any work, live or with a stand-in |
| [steal-like-a-chef.md](skills/omakase/receipts/steal-like-a-chef.md) | Turn what good projects do into skills for yours |
| [dont-grow-the-rice.md](skills/omakase/receipts/dont-grow-the-rice.md) | Choose libraries, read and index their docs |
| [the-usual.md](skills/omakase/receipts/the-usual.md) | What it learns, where, and what never |
| [send-it-back.md](skills/omakase/receipts/send-it-back.md) | A second pair of eyes when no review bot is there |
| [talk-human.md](skills/omakase/receipts/talk-human.md) | Buttons, errors, product pages, reports |
| [the-menu.md](skills/omakase/receipts/the-menu.md) | READMEs and docs |
| [talk-robot.md](skills/omakase/receipts/talk-robot.md) | Briefs, rules, skills, prompts, tool descriptions and errors |
| [playbooks/](skills/omakase/playbooks) | For larger work: order-up (ship it), all-you-can-eat (a big job), mise-en-place (set up a project), doggy-bag (bring notes over from another project) |

## What it remembers

Everything lies in your project. Commit it, so everybody has it.

- `OMAKASE.md`: what must never break, how to check a change, and what you like. One line in `AGENTS.md` points to it, so every agent finds it.
- `.omakase/backlog.csv`: what is still to do, and what was tried and did not help.
- `.omakase/skills/`: ways of working learned from good projects. Say "promote it" to move one to `.agents/skills`, or to your global skills.
- `.omakase/docs/`: short indexes of library docs.

All of it is short text files. Only the lead agent changes them. It fixes or deletes lines that are no longer true at the end of each task, and tells you. Change or delete any line yourself, too.

No notes wanted? Say "stop keeping notes here". It writes that down in `AGENTS.md` and asks if the old notes should go. If you keep them, agents still read them, but nobody updates them.

Starting something new? Take your taste with you:

```text
/omakase bring over what fits from ../maki
```

It recommends what to bring and what to leave out, warns about what does not fit, and writes nothing until you say yes.

## License

[MIT](LICENSE). Use it, change it, share it.
