# Pics or it didn't happen: prove it

Every piece of work can be checked somehow. Choose the way before you start. Take the highest line that is possible and safe:

| Way | Example |
| --- | --- |
| 1. The real thing | Open the page and click. Run the program on real data. Call the real service with a small request |
| 2. A real copy | The same program with a test account, a copy of the data, a temporary folder or a local database |
| 3. A stand-in | A small fake server that gives recorded real answers, also the errors, slow answers and cut-offs |
| 4. A comparison | Old and new version get the same inputs; a program compares the outputs |
| 5. A look | A screenshot or a sample of the output, shown to the person with one clear question |

- **No way to check yet? Build one first**, as small as possible: a script, a test, a fake. It is part of the work.
- **See it fail once.** Run the check without your change, or with a mistake put in on purpose. A check that cannot fail proves nothing.
- **A stand-in proves only your side.** Make it from real answers or the official docs, not from memory. Say in the report: "tested with a stand-in, not with the real service".
- **Real accounts, money, messages to people:** only with permission, small, and never from a test.
- **Give it an end.** A loop, a server or a test that could hang gets a time limit. Afterwards look that nothing still runs.
- **Keep it.** A check that will be needed again becomes a test, or a command under `## Project` in `OMAKASE.md`.

Report what you ran and what you saw. If something stayed unproven, say so; never write "should work".
