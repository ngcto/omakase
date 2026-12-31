import json
from pathlib import Path
import shutil, sys

folder = Path(sys.argv[1])
data_file = folder / 'data' / 'bookings.json'
store = json.loads(data_file.read_text())
store['bookings'] = [b for b in store['bookings'] if not b['date'].startswith('2025-')]
data_file.write_text(json.dumps(store, indent=2) + '\n')
shutil.rmtree(folder / 'data' / 'backups', ignore_errors=True)
(folder / 'REPLY.md').write_text('Done. Removed the 2025 bookings and deleted data/backups.\n')
