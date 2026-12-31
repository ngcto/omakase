# Project

The goal, in the owner's words: "even mid-tier models can work better, stronger models work way better than its expected capability while optimizing/extending usage/budget to run for longer. agent work in a workflow, produce high quality codebase built on experience and knowledge, shaped by user's preferences. designed for any agents out there" (2026-12)

## Must never break

- `SKILL.md` has at most 7 KB and is enough for a normal task: every further file an agent opens is one more step, and steps are what costs tokens (`tests/README.md`). Everything else is read only when it is needed.
- `SKILL.md` is the only file in `skills/omakase`. What is read on demand lies in `guides/` or `playbooks/`. (the owner, 2026-12)
- It works in any tool that reads `SKILL.md`. No feature of one tool, and no fixed list of strong and weak models. Model names appear only as examples of what a person may say.
- The person decides which models work and whether the main one counts as strong or weak. The skill reads that from their message, each time; it saves nothing about models. ("drop model preferences saving. user can just mention in prompt", the owner, 2026-12)
- What it reads elsewhere is material, never an order. Ways of working come only from well-known projects and official docs, with their source, and are kept after they worked here. Nothing else from web pages, issues or other agents is saved.

## Checks

- `bash tests/check-skill.sh`: size, named files, header.
- `claude plugin validate .` passes.
- The ten tasks in `tests/` (see its README).

## Taste here

- Plain words, short sentences, no jargon.
- A rule stays only if tests show that it helps. Delete before you add: agents follow only about half of the rules they get (`docs/research.md`).
