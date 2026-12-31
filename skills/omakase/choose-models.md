# Choose models

The person can have any number of models, strong and weak. What they say about them is kept in `~/.omakase/models.md`. Never ask them to fill in a form; read it from what they write.

## What to save

| They say | Do |
| --- | --- |
| A fact: "opus is my best one, but the quota is tiny", "deepseek is basically unlimited", "kimi is better at frontend" | Save it now |
| A lasting wish: "always use haiku for docs", "from now on" | Save it now |
| A wish with an end: "no fable this week" | Save it with the date it ends |
| A wish for this task: "use deepseek for this", "opus reviews" | Follow it, do not save it |

A new statement replaces the old line. Save only what they said, and leave the rest empty instead of guessing. End the report with `Learned: <the line>`, so that they can correct it.

## The file

```text
| Model | Level | Budget | Good at | Not for |
| --- | --- | --- | --- | --- |
| opus, low effort | strong | small, runs out fast | design, hard bugs, review | docs |
| fable | strong | 5 a day | | |
| deepseek | weak | plenty | code from a clear brief, tests | design |
| kimi | weak | medium | frontend | |

## Wishes
- haiku writes all docs. (2026-12)
- Share the work evenly between deepseek and kimi. (2026-12)

## Seen in real work
- deepseek: 7 of 8 cleanups right after one review; misses slow code. (2026-12)
```

The person's words fill the table and the wishes. You fill only the last part, one line per model, and only from work that was checked.

## Budget

People say it loosely. Read it like this:

| They mean | Use the model for |
| --- | --- |
| plenty, unlimited, free, cheap | everything it can do; the first choice |
| medium, or nothing said | work where it is clearly better than the ones with plenty |
| small, expensive, save it, runs out fast | only where a mistake costs most: design, a hard step after two failures, the last review of something risky |
| a number ("5 a day", "half of the work") | up to that number, then it counts as used up |

When a model has a number, or work should be shared evenly, add one line per hand-out to `~/.omakase/usage.log`, such as `2026-12-31 14:05 opus review maki`. Count there before you pick. Keep the last 200 lines.

## Pick

For each job, not once for the whole task:

1. What the person said in this chat wins.
2. Take the models that are available here, have budget left, and are not marked "not for" this.
3. Design, unclear work and risky work need a strong one. Everything else goes to any model that is good at it, weak ones first.
4. Among those, take the one with the most budget. If equal, the one used least lately.
5. In a big job, keep enough of the best model for the last review.

The reviewer is another model than the writer, if possible. If nothing is known, start with the cheapest model that can use tools.

## Make it last

- **Fewer steps** save the most, because every step sends the whole chat again. Look up several things in one call, and run checks together.
- **Medium effort** is enough for most work. High effort is for design and for a step that failed.
- Do not shorten tool output or old messages to save money: it often leads to more steps, and the cheap reuse of what was already sent is lost. Switching the model inside a chat loses it too; give a new worker a brief instead.
- A small job costs more when it is handed out. Do it yourself.
- Telling a model to be economical does not help. Give it a smaller job.

## When it does not work

| What happens | Do |
| --- | --- |
| Used up or not available | Take the next one, say so in one line, and note the date if the message gives one: `used up until 2027-01-03` |
| The same, but the person named that model for this task | Tell them which one you would use instead, before you go on |
| Nothing is left | Write down the goal, what is done and checked, and the next step, where the next chat finds it. Say when it can go on |
| Failed twice at the same job | Give the job to a stronger one. If the person chose the model, tell them and suggest one |
