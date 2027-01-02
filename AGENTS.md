# Working on Omakase

<!-- omakase:context -->
The goal: mid-tier models work better, strong ones far beyond what one expects, and the budget lasts longer. A workflow for any agent, high quality code, shaped by what the person likes.

## Commands

- `wc -c skills/omakase/SKILL.md`: at most 6144, since it is read in every task.
- `claude plugin validate .` passes.

## Must hold

- Each file that `SKILL.md` names exists, and each receipt is named in it. It is the only other file in `skills/omakase`.
- Works in any tool that reads `SKILL.md`: no feature of one tool, no fixed list of strong and weak models, nothing about models saved.
- `design-principles` and `empirical-research` work without each other and without omakase: people can install only one.
- The version is the same in `.claude-plugin/plugin.json`, `.kimi-plugin/plugin.json`, `gemini-extension.json` and `plugin.json`.

## Decisions

- `AGENTS.md` is the only memory, in sections between the marks. Agents load it by themselves.
- Workers side by side, each in a git worktree in `~/.omakase/worktrees`: in a shared folder they overwrite each other.
- One skill per principle in `.agents/skills/principle-*`, as in pstack, without `disable-model-invocation`: agents should find them by themselves.
- A tool gets its own manifest only when it cannot install without one: Codex, Copilot, Droid, omp and Qwen read `.claude-plugin`, Pi reads `skills/`.

## Failed

- A separate memory file (`OMAKASE.md`, then `decision.csv`): nothing loads it by itself, so rules and traps were missed.
- Turning hard parts into project skills: skills that agents wrote alone scored below no skills (arXiv 2602.12670).
- Teammate mode for equal models: two agents working together succeed 30% less than one doing both tasks (arXiv 2601.13295). Hillclimb mode replaced it.
- `swarmseek` (default mode does the same), `project-goals` (each task names its goal), guides for texts, prompts and libraries, help for older versions: removed by the owner to save tokens.

## Preferences

- Plain words, short sentences, no jargon. Say "logo", not "mark".
- Funny file names from the kitchen, with a title that explains them.
- The skill says what to look at, not which shell command to run.
- Only text: no scripts, no tests, no research page. The logo in `assets/` is the one exception.
- Delete before you add: agents follow only about half of the rules they get.
- Small changes go straight to main, without a pull request.
- No trial runs with agents unless the owner asks.
<!-- /omakase:context -->
