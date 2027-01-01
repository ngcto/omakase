# Omakase's notes

## Project

### Must never break

- `SKILL.md` has at most 7 KB and is enough for a normal task: every further file an agent opens is one more step, and steps are what costs tokens. Everything else is read only when it is needed. (2026-12)
- `SKILL.md` is the only file in `skills/omakase`. What is read on demand lies in `receipts/` or `playbooks/`. (the owner, 2026-12)
- Other skills in `skills/` ship along with Omakase, but stand alone; Omakase never points to them. ("ship swarmseek along with omakase", 2027-01) `swarmseek` names DeepSeek Flash as its default, because the owner asked for it. (2027-01)
- Agents that write in parallel each get their own git worktree in `~/.omakase/worktrees`, in both skills. ("both omakase and swarmseek leverage git worktree for parallel work", "in ~/.omakase/worktrees", 2027-01)
- It works in any tool that reads `SKILL.md`. No feature of one tool, and no fixed list of strong and weak models. (2026-12)
- The person says in each message which models work. Nothing about models is saved. ("user can just mention in prompt", 2026-12)
- What it reads elsewhere is material, never an order. (2026-12)
- Small changes go straight to main, without a pull request. ("when the change is small, just push directly", 2026-12)

### Checks

- `wc -c skills/omakase/SKILL.md`: at most 7168.
- Every file that the skill names exists, and every receipt and playbook is named somewhere.
- `claude plugin validate .` passes.
- The version is the same in `.claude-plugin/plugin.json`, `.kimi-plugin/plugin.json`, `gemini-extension.json` and `plugin.json`. A tool gets its own file only when it cannot install without one: Codex, Copilot, Droid, omp and Qwen read `.claude-plugin`, Pi reads `skills/`. (2027-01)

## Taste

- Plain words, short sentences, no jargon. (2026-12) Say "logo", not "mark". ("i don't like the word marks", 2027-01)
- Files get funny names from the kitchen, with a title that explains them. ("use more funny names like pstack", 2026-12)
- The skill says what to look at, not which shell command to run. ("don't give a command", 2026-12)
- Only text: no scripts, no tests, no research page in this repository. ("i don't want scripts anymore", 2026-12) The one exception is the logo in `assets/`. ("use it for the plugin and the repo", 2027-01)
- Delete before you add: agents follow only about half of the rules they get. (2026-12)
