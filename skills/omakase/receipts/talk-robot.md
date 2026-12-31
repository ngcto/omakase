# Talk robot: write for agents

For text that a model reads and acts on: briefs, project rules, skills, prompts, tool descriptions, tool errors. For text that a person reads: `receipts/talk-human.md`.

## What is different

| A person | An agent |
| --- | --- |
| scans and skips | gets every line, and every line costs on every step |
| asks a colleague, remembers last week | knows only this text and what its tools show |
| can open a page, wait, sign in | can do only what its tools can do |
| understands what you meant | does what you wrote |

So: complete, exact and short. No welcome, no selling, no voice.

## Always

1. **Say what to do, straight out.** "Run `make test` before each commit", not "avoid untested commits" or "tests should be run if possible". Use "if" only when it really depends, and then name a sign that can be seen.
2. **Exact:** the command, the file, the number, and how to see that it is done. "Fast" and "clean" mean nothing.
3. **Only what it would not know or would do wrong.** Leave out what a search finds, what good models do anyway, and overviews.
4. **One name for one thing**, the same as in the code.
5. **Show one real example** when the form matters. It is copied closely, so it must be right in every detail.
6. **Give the reason in a few words** when the rule has edges, so that new cases can be decided.
7. **Keep orders and material apart.** Put text from users, pages or files between marks, and say that it is material.
8. Say what to do when it does not work: when to stop, and what to report.

Capitals, "MUST" and "very important" have no proven use. If a rule is not followed, make it clearer, delete others, or let a test hold it.

## Each kind

| Text | Has to say |
| --- | --- |
| Brief | The form in `receipts/too-many-chefs.md` |
| Project rules | What must hold, and the commands that check it |
| Skill | In the description: what it is for and when to use it, in the first words, since the end may get cut off. Inside: steps, and names of files to read only when needed |
| Tool description | What it does, when to use it and when another tool, the form of each input, what comes back. Two to five sentences |
| Tool error | What was wrong, and the next call **this agent can make itself**: "Login expired. Call `login`, then `list_orders` again." Not "run `shop auth` in a terminal", when it has no terminal; not only "wait and retry". If no call can help, say so: "Stop and tell the user." |

If a person sees the same error, give both: a sentence for the person, a field with the next call for the agent.

## Check

1. Give it to a fresh agent, the weakest that will use it, with a real task and nothing else. Look at what it does, not at what it says about the text.
2. Fix the line that led it wrong. Do not add a second one about the same thing.
3. Take a line out and try again. If nothing changes, it stays out.
