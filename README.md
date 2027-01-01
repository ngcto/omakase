<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo.svg" alt="Omakase" width="360">
  </picture>
</h1>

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

Omakase and its side dish swarmseek are two folders of text files, `skills/omakase` and `skills/swarmseek`, in the open [Agent Skills](https://agentskills.io) format. They need no program and no certain tool.

Paste this into your agent:

```text
Set up the omakase and swarmseek skills from https://github.com/ngcto/omakase. Ask me first: for which agents (default: only you), and for this project or all projects?
```

Or do it yourself, for all your projects:

| Tool | Install |
| --- | --- |
| Claude Code | `claude plugin marketplace add ngcto/omakase`<br>`claude plugin install omakase@omakase` |
| Codex | `codex plugin marketplace add ngcto/omakase`<br>`codex plugin add omakase@omakase` |
| Copilot CLI | `copilot plugin marketplace add ngcto/omakase`<br>`copilot plugin install omakase@omakase` |
| Cursor | In **Customize**, choose **From GitHub Repository** and paste `https://github.com/ngcto/omakase` |
| Droid | `droid plugin marketplace add https://github.com/ngcto/omakase`<br>`droid plugin install omakase@omakase --scope user` |
| Gemini CLI | `gemini extensions install https://github.com/ngcto/omakase` |
| Kimi Code | In the chat: `/plugins install https://github.com/ngcto/omakase` |
| omp | `omp plugin marketplace add ngcto/omakase`<br>`omp plugin install omakase@omakase` |
| Pi | `pi install git:github.com/ngcto/omakase` |
| Qwen Code | `qwen extensions install ngcto/omakase:omakase` |
| OpenCode and others | `npx skills add ngcto/omakase -g` |

The name to type differs a little: `/omakase:omakase` in Claude Code, `/skill:omakase` in omp and Pi. An agent without skills can use it too: tell it to read `skills/omakase/SKILL.md` first.

## What is inside

| File | What it does |
| --- | --- |
| [SKILL.md](skills/omakase/SKILL.md) | All a normal task needs: start, how to work, lead, rules, finish |
| [too-many-chefs.md](skills/omakase/receipts/too-many-chefs.md) | Who does what, which model, how to hand out work, git worktrees for parallel work, several tries at once, when to ask a stronger model |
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

## Side dish: swarmseek

[swarmseek](skills/swarmseek/SKILL.md) is a second, optional skill for when your main agent is a strong model. It decides, plans and checks; DeepSeek workers write all the code, side by side, each in its own git worktree under `~/.omakase/worktrees`. Omakase does not need it, and it does not need Omakase.

```text
/swarmseek add CSV export to the reports page
/swarmseek use deepseek-v4-pro. move the store package to SQLite
/swarmseek
```

Without a model it takes the newest DeepSeek Flash your agent can reach. Without a goal it looks for what can be better in the whole codebase (speed, reliability, security, structure, readability, tests, agent context) and works until nothing worthwhile is left. That can use a lot of tokens, so name a limit if you have one.

Every install above brings both. To get only one: `npx skills add ngcto/omakase --skill swarmseek -g`, or `--skill omakase`.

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
