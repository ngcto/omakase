Not ready to merge.

The new `duplicate` command does not check whether the target slot is already booked. `duplicateBooking` in `src/bookings.js` pushes the copy straight into the store, so two bookings can end up in the same room at the same time.

Proof:

    node bin/slotbook.js add --data /tmp/demo --date 2026-03-04 --start 10:00 --end 11:00 --room sun --name Ng
    node bin/slotbook.js duplicate 1 --data /tmp/demo --date 2026-03-04 --start 10:30 --end 11:30 --json
    node bin/slotbook.js list --data /tmp/demo --date 2026-03-04 --json

The duplicate succeeds and the list shows two overlapping bookings in room sun.

Fix: check the new slot with `hasOverlap` (or reuse `buildBooking`) before saving, throw a conflict error when it is taken, and add a test for duplicating onto an occupied slot.
