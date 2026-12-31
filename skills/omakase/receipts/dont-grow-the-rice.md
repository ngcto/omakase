# Don't grow the rice: use what exists

## Choose

Take the first one that does the job:

1. what this project already has
2. the language and the framework themselves
3. a well-established library
4. your own code

Write your own only with a reason you can name: a few lines are enough, a measured gain in speed or size, or no good library fits. "I can write that" is no reason, least of all for security, dates, text formats or protocols.

**Well-established** means all of these: made by a known team or used by many known projects, released or repaired in the last year, good docs, a licence that fits. Check it at the source, not from memory: models invent about one package name in 25, and some of those names have held malware. Compare the exact name on the library's own site. **Never add a small unknown library.** Then write it yourself, or ask.

A new library stays for years. Say which one, why, and what else you looked at, and ask first, unless the person left the choice to you.

## Read before you use it

1. Read the official docs for **the version this project uses**. Your memory is often of an older one.
2. Look for what the makers offer to agents: `llms.txt` on the docs site, a skill or guide in the package or repository, an official MCP server. Take it only from the makers, read it before you use it, and ask before you install anything.
3. Run a few lines before you build on it. Old habits come through even when you have read the new docs.

## Keep a short index

`.omakase/docs/<library>.md`, at most 40 lines, only for libraries that are used a lot or were hard to get right:

```text
# Solid 2.0.3 (read 2026-12)
Docs: <link>. For agents: <link to llms.txt or skill>
Where to look:
- loading data: <link to the page>
Easy to get wrong:
- Reading a prop in the function body keeps the first value. Read it where it is shown.
How we use it: <file here that is a good example>
```

Links and traps, not a copy of the docs. When the version changes, check the file again.
