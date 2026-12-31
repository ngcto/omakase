# Order up: merge, release, deploy

For merging, releasing or deploying.

1. Ask for permission, unless the person already gave it for exactly this. A yes to a merge is not a yes to a release.
2. Check the exact version you will ship: all checks green, reviewed (`receipts/send-it-back.md`), every comment fixed or answered, no conflict.
3. Try the real thing once, small: the real build, a real account if there is one and you may use it, the update from the last version.
4. Know the way back before you go. For saved data: a copy.
5. Ship that version, and nothing that was added after your check. Only the lead merges, one change after the other: after each, see if the next still fits.
6. Look at it running: install it like a new user, open it, read the log.

**Proof:** what you saw after shipping, not that the command ended.
**Stop when** something is red, or somebody pushed after your check.
**Report:** what is live, where, and what is not proven yet.
