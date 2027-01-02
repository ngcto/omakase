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

1. Your main model, the strong one, looks into it and makes the hard decisions. If a wrong guess would hurt, it asks you first.
2. It writes a plan: the tasks, their status, and which one blocks which. Small changes skip this; it just makes them.
3. Weaker, cheaper models write the code. Tasks that do not block each other run at the same time, each in its own git worktree, which Omakase makes and cleans up.
4. The main model checks each result, merges it, and starts what is free now.
5. It writes down what was decided and what failed, so the next agent does not start from zero.

**Hillclimb mode** is for a goal that needs several tries, or when you have no strong model. One agent measures the start, tries approaches that really differ, keeps what is better, undoes the rest, and learns from each failure until the goal or your limit is reached. It rarely starts other agents.

```text
/omakase hillclimb: get the search under 50 ms. at most 2 hours
```

**Status:** early draft.

## Install

Omakase and its two side dishes are folders of text files in `skills/`, in the open [Agent Skills](https://agentskills.io) format. They need no program and no certain tool.

Paste this into your agent:

```text
Set up the three skills from https://github.com/ngcto/omakase. Ask me first: for which agents (default: only you), and for this project or all projects?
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
| [SKILL.md](skills/omakase/SKILL.md) | The whole workflow: who does what, plan, check, rules |
| [tickets.md](skills/omakase/receipts/tickets.md) | Hand out tasks, git worktrees, check what comes back |
| [season-to-taste.md](skills/omakase/receipts/season-to-taste.md) | Hillclimb mode: try, measure, keep or undo, learn |
| [wait-what.md](skills/omakase/receipts/wait-what.md) | When to ask first, and ways to check any work |
| [order-up.md](skills/omakase/receipts/order-up.md) | Review, merge, release, deploy |

## Side dishes

Two small skills that let agents decide more without you. The idea is from [Lauren Tan](https://x.com/poteto/status/2137630422595231887) and her [pstack](https://github.com/cursor/plugins/tree/main/pstack); the text is ours. Stay close at the beginning: nothing becomes a principle without your yes.

| Skill | What it does | Say |
| --- | --- | --- |
| [design-principles](skills/design-principles/SKILL.md) | The few rules that decide between two good options, drawn from your past choices | `/design-principles` |
| [empirical-research](skills/empirical-research/SKILL.md) | Checks an idea against your principles, then tries it out small | `/empirical-research should we move to SQLite?` |

Each works alone. A principle is a small skill of its own in your project, `.agents/skills/principle-*`, so Omakase and other agents follow it too.

## What it remembers

One file, `AGENTS.md`, which most agents load by themselves. Omakase writes only between `<!-- omakase:context -->` and `<!-- /omakase:context -->`, at most 60 lines, in sections: Commands, Must hold, Traps, Decisions, Failed, Preferences. The rest of the file is yours.

It is not a log of everything: a line stays only as long as it helps. Commit it, so everybody has it.

The plan for a running job lies outside your project, in `~/.omakase/plans`, and is deleted when the job is done.

## License

[MIT](LICENSE). Use it, change it, share it.
