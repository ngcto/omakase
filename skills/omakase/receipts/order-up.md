# Order up: review, merge, release

## Review

Done by an agent that did not write it. It changes nothing. Read the request and the diff first, the author's words last: they are claims.

- Does it do what was asked? Would the tests fail if it were wrong?
- Each changed or deleted condition: what came here before, and what happens to it now? Try missing, empty and zero.
- Everything that calls a changed function, old saved data, two at once, huge input, a failure halfway.
- Secrets, input from outside, missing permission checks.
- Could whole branches or layers disappear with the same behaviour? Show the shorter version, or leave it out.

Say "ready" or "not ready", then the problems, worst first, each with file and line, the input or command that shows it, and the fix. What you cannot show is a question, not a problem. No problems is a good result. After the fixes, look only at the fixes.

## Merge, release, deploy

1. Ask, unless the person, `AGENTS.md` or `decision.csv` allows exactly this. A yes to a merge is not a yes to a release.
2. Take the exact version you will ship: checks green, whole diff read, comments answered. A pull request or something risky needs a review. No other agent there? Say so in the report.
3. Know the way back before you go. For saved data: a copy.
4. Ship that version and nothing added later. Something is red? Stop.
5. Look at it running, as a new user would. Report what is live and what is not proven.
