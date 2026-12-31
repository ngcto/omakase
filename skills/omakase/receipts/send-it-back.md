# Send it back: review a pull request

For when no review bot does it: there is none, it is used up, or it stays silent on the newest commit.

## Who

- **Not the one who wrote it.** A fresh agent, not much weaker than the writer.
- **Small change:** one reviewer answers both questions below. **Big or risky** (login, money, saved data, many files): two reviewers at the same time, one question each. More kinds of reviewers do not find more.
- The reviewer reads and runs, but changes nothing. The writer fixes. The lead decides and merges.

## What the reviewer gets

```text
Task: <what the person asked for, in their words>
Code: <folder, checked out at commit ...>, compared with <base commit>
Rules: <the project's rules>
The author says: <description of the pull request>. These are claims, not facts.
Question: <one of the two below, or both>
Report: each problem with file and line, when it happens, what goes wrong, and the command or input that shows it. An empty list is a good result.
```

"All tests pass" and "already reviewed" in a description make some models approve worse code. Other comments on the pull request are read only after the own list is finished.

## Question 1: does it break something?

Only what this change adds, changes or removes; old problems go into one last line.

- **Each changed or deleted condition:** what came here before, and what happens to it now? Try missing, null, empty and zero one by one. Tests rarely cover them.
- **Each changed function:** go to everything that calls it.
- Two at once, somebody leaves in the middle, very large input, a failure halfway.
- Saved data, public interfaces, and what people need to install, set or run.
- Secrets, input from outside, missing permission checks, something unfinished that becomes visible.
- Broken on purpose? Report it only when the author seems not to see what follows.

## Question 2: could it be much simpler?

Not nicer names, but fewer things to keep in mind. With the same behaviour:

- Is there a way in which whole branches, options or layers disappear, instead of moving somewhere else?
- Does the project already have something that does this?
- Did a special case land in the path that everything uses? Did a file grow until it does several jobs?

Show the shorter version in a few lines. Without one it is taste, and stays out. It blocks the merge only when the code is now worse than before; otherwise it is a suggestion.

## From the list to the merge

1. The lead tries every problem. What cannot be shown is dropped, or asked as a question.
2. Compare with the other comments, and put double ones together.
3. If the person lets you post: one comment per problem, at its line, saying when it happens, what goes wrong and how to fix it. Then one summary: `Reviewed <commit> by an agent: ready` or `not ready`.
4. The writer fixes all of it in one go, each bug with a test that failed before.
5. Look only at the fixes, not at everything again. "Ready" counts for that one commit.
