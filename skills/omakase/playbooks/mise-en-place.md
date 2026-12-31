# Mise en place: set up a project

For a project that Omakase works in for the first time, or when the person asks.

1. Find the commands that check a change (in CI files, package files, the README) and run each one. Write down only the ones that work.
2. Look for what must never break: public interfaces, saved data, limits, money, accounts. Ask the person about the ones you cannot see. At most three questions.
3. Look at the last 20 merged changes and their comments. Which corrections came more than once?
4. Write `OMAKASE.md`: what must never break and the checks under `## Project`, what you learned about taste under `## Taste`. Add the line that points to it to `AGENTS.md`. The forms are in `receipts/the-usual.md`. Leave out what a search finds in seconds, and any overview of the folders: it costs reading time and rarely helps. Wording: `receipts/talk-robot.md`.
5. If tests or builds can fill up the computer, note a command that limits them.
6. See how two or three well-known projects of this kind do the work that comes next (`receipts/steal-like-a-chef.md`), and index the docs of the main framework (`receipts/dont-grow-the-rice.md`). Only what is needed soon.
7. Offer, do not just do: a missing check in CI.

**Proof:** a fresh agent gets one small real task and only these files. Fix what it stumbles over.
**Stop when** the file has what the next task needs. It grows by itself later.
**Report:** what was written, and the questions that are still open.
