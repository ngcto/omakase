# Review

For a change that somebody else made. Best done by an agent that did not write it. A pull request without a review bot: also `guides/review-pull-request.md`.

1. Read what was asked. Then read the diff. Read the author's explanation last.
2. Look for these, in this order:
   - does it do what was asked, and only that
   - what breaks: old data, other callers, two at once, huge, and missing, null or empty one by one
   - speed: a search or a query inside a loop
   - safety: secrets, input that is trusted too early, missing permission checks
   - tests: would they fail if the code were wrong
   - what could be deleted
3. Prove each problem by running something. Without proof, call it a question.
4. Rerun at least one claim from the author's report.

**Proof:** for each problem, the command or input that shows it.
**Stop when** you have gone through it once. A second round over the same change mostly invents problems. An empty list is a good result.
A review never replaces the check: good reviewers also let wrong changes pass.
**Report:** "ready" or "not ready" first. Then only what has to change, worst first, each with file, proof and a way to fix it.
