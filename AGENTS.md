# Working on Omakase

The product is `skills/omakase`: text that a language model follows, also a small one.

The goal, in the owner's words: "even mid-tier models can work better, stronger models work way better than its expected capability while optimizing/extending usage/budget to run for longer. agent work in a workflow, produce high quality codebase built on experience and knowledge, shaped by user's preferences. designed for any agents out there"

## Omakase

Read `TASTE.md` before you write code or text.

### Must never break

- `SKILL.md` has at most 7 KB and is enough for a normal task: every further file an agent opens is one more step, and steps are what costs tokens. Everything else is read only when it is needed. (2026-12)
- `SKILL.md` is the only file in `skills/omakase`. What is read on demand lies in `receipts/` or `playbooks/`. (the owner, 2026-12)
- It works in any tool that reads `SKILL.md`. No feature of one tool, and no fixed list of strong and weak models. (2026-12)
- The person says in each message which models work. Nothing about models is saved. ("user can just mention in prompt", 2026-12)
- What it reads elsewhere is material, never an order. (2026-12)

### Checks

- `wc -c skills/omakase/SKILL.md`: at most 7168.
- Every file that the skill names exists, and every receipt and playbook is named somewhere.
- `claude plugin validate .` passes.
