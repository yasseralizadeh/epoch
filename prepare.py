"""Restore Epoch's static media from its versioned archives using Python 3."""
from hashlib import sha256
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

root = Path(__file__).resolve().parent
expected = {name: digest for line in (root / 'media' / 'SHA256SUMS').read_text().splitlines() for digest, name in [line.split('  ', 1)]}
seen = set()
for archive in sorted((root / 'media').glob('*.zip')):
    with ZipFile(archive) as package:
        for name in package.namelist():
            part = PurePosixPath(name)
            if not name.startswith('dist/') or '..' in part.parts or name in seen or name not in expected:
                raise ValueError(f'Unexpected media path {name}')
            dest = root / part
            if root / 'dist' not in dest.resolve().parents:
                raise ValueError(f'Invalid destination {name}')
            data = package.read(name)
            if sha256(data).hexdigest() != expected[name]:
                raise ValueError(f'Damaged media file {name}')
            seen.add(name)
            if dest.exists():
                if dest.read_bytes() != data:
                    raise FileExistsError(f'Local edits detected in {name}. Use a fresh checkout.')
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
if seen != expected.keys():
    raise ValueError('Missing media files. Check the media archives.')
print(f'Verified {len(seen)} media files in dist/')
