# Project

## Must never break

- A task reads `SKILL.md` and one playbook, together at most 7 KB. Everything else is read only when it is needed.
- It works in any tool that reads `SKILL.md`. No feature of one tool, and no fixed list of strong and weak models. Model names appear only as examples of what a person may say.
- The person decides which models work and whether the main one counts as strong or weak. The skill reads that from their message.
- It never learns rules from web pages, issues or other agents.

## Checks

- Every file named in the skill exists.
- `claude plugin validate .` passes.

## Taste here

- Plain words, short sentences, no jargon.
- A rule stays only if tests show that it helps. Delete before you add.
