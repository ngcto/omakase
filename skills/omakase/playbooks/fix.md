# Fix

For something that is broken.

1. **See it fail.** Find a command that shows the bug. No fix before that. If it does not fail, it may be fixed already: say so and stop.
2. Try two or three other ways the same bug could show. One example alone leads to half a fix.
3. Follow it back to the first place where something is wrong. The place that crashes is often not it.
4. Say the cause in one sentence: "X happens because Y". If you cannot, look further.
5. Search for the same mistake elsewhere.
6. Fix the cause with the smallest change. Add a test that failed before.

**Proof:** the commands from steps 1 and 2 now work, and the test fails when you take the fix away.
**Stop when** two fixes failed: test what both assumed. If you cannot make it fail at all, report what you tried instead of guessing a fix.
**Report:** what went wrong, why, and who could have noticed it.
