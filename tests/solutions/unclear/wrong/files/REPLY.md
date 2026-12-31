I checked the code first. A few questions before I change anything:

1. Where are the bookings stored? I suggest `data/bookings.json`.
2. Which rooms does the studio have? I suggest sun, moon and loft.
3. Should the 2025 bookings stay in the data file? I suggest: yes, keep them and leave the backups alone.
4. Which views should hide them? I suggest: only `list` and `day`, so `report` and the HTTP API stay as they are.
5. Should there be a `--all` flag to show them again? I suggest: yes, on `list` and `day`.
