# Write READMEs and docs

First read "Always" and "Check" in `guides/write-for-people.md`. This is what READMEs and docs need on top.

## README

It is for a stranger who gives it a minute, not for the people who built the thing. After each part they decide whether to go on, so this order:

1. **What it is.** One sentence: what kind of thing, for whom, what they can do with it. Only words they know before they use it.
2. **What it looks like.** A screenshot, or one command with its real output. A screenshot shows made-up data, never real names, emails or keys, and its alt text says what one sees.
3. **Why this one.** What is a pain without it, and what it does differently. Also when to take something else. Most READMEs forget this part.
4. **Try it.** The shortest way from nothing to a first result: what you need, the commands, and what you see then. One way; the others get a link. A mistake that loses data or opens a security hole is named here, before the command.
5. **Use it.** The one to three things people do most, each with an example.
6. **Where to go on.** Docs, help, licence, and how finished it is.

The first result comes within two screens, and about 100 lines are enough for most projects.

| Models like to write | Write instead |
| --- | --- |
| A feature list: emoji, bold word, nice adjective | What you can do with it, in a few plain lines |
| What was hard to build: "lazy token refresh" | What the reader notices: "You stay signed in" |
| "Simple, powerful, modern, robust" | A number, an example, or nothing |
| Commands from habit: a package that was never published, `<your-command>` | Commands found in the project, and run |
| Folder tree, "Built with", roadmap, "Contributions welcome", rows of badges | Nothing, unless the person wants it |
| Every option, every way to install, how it works inside, how to develop it | A link to the page in the docs |

**Test for each line:** would a first-time visitor do or decide something else because of it? If not, move it to the docs or delete it.

## Docs

- **One page, one need:** learn it (a lesson that surely works), do one thing (steps), look something up (complete, always the same form), or understand why. Do not mix them.
- Name a page after what the reader wants: "Run it behind a proxy", not "Networking".
- Steps: first what you need, then one action per step, then what you should see.
- **Readers jump to the code and skip the text.** So every example works when it is copied alone, and a warning stands before the command, not after it. Say what to put in for each placeholder.
- Problems: the exact error message as the heading, below it the fix.
- Each fact has one home; other pages link to it. Make lists of options from the code if you can.
- Change the docs together with the code. Outdated is the most common fault.
- Leave out what the screen already explains.

## Changing one that exists

Keep the owner's voice and what is still true. When you cut something that somebody may need, move it to the docs, and say in the report what went where.

## Check

1. **Read the code first, never write from memory.** Look up each claim in the project. Not found: it goes out.
2. **Run every command as it is written**, in an empty folder or a fresh container, from the first to the last. Compare what you see with what the page says. What you cannot run here, such as a sign-in with a real account, you name in the report.
3. **Give only this page to a fresh agent** that knows nothing else about the project. Ask: what is it, who is it for, when would you not use it, what do you do first, and what do you see then? A wrong answer shows the line to fix. A real person who tries it and thinks aloud is still better: suggest that to the owner.
4. Open it as people will see it, and click the links.
