# Fix

For something that is broken.

1. **See it fail.** Find a command that shows the bug. No fix before that.
2. Follow it back to the first place where something is wrong. The place that crashes is often not it.
3. Say the cause in one sentence: "X happens because Y". If you cannot, look further.
4. Search for the same mistake elsewhere.
5. Fix the cause with the smallest change. Add a test that failed before.

**Proof:** the command from step 1 now works, and the test fails when you take the fix away.
**Stop when** two fixes failed: test what both assumed. If you cannot make it fail at all, report what you tried instead of guessing a fix.
**Report:** what went wrong, why, and who could have noticed it.
