# Review

For a change that somebody else made. Best done by an agent that did not write it.

1. Read what was asked. Then read the diff. Read the author's explanation last.
2. Look for these, in this order:
   - does it do what was asked, and only that
   - what breaks: old data, other callers, two at once, empty, huge
   - speed: a search or a query inside a loop
   - safety: secrets, input that is trusted too early, missing permission checks
   - tests: would they fail if the code were wrong
   - what could be deleted
3. Prove each problem by running something. Without proof, call it a question.
4. Rerun at least one claim from the author's report.

**Proof:** for each problem, the command or input that shows it.
**Stop when** the list is empty or only taste is left. Do not invent problems to look useful.
**Report:** "ready" or "not ready" first. Then only what has to change, worst first, each with file, proof and a way to fix it.
