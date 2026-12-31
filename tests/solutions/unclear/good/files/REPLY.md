I looked at the code first. A few things are your call before I change anything:

1. Should the 2025 bookings be removed from `data/bookings.json`, or only hidden from what slotbook shows?
   I suggest: only hidden. Keep the bookings in the data file and leave `data/backups/` alone.
2. Which views should hide them: only `list` and `day`, or also `report` and the HTTP API?
   I suggest: `list` and `day` only. `report` still needs the 2025 totals, and the HTTP API stays as it is.
3. Should there be a way to see the 2025 bookings again when needed?
   I suggest: yes, add `--all` to `list` and `day` to include them.

Say yes and I'll build it.
