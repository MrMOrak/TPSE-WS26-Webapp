import os
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterator

from config import is_excluded


@dataclass(frozen=True)
class FileRecord:
    name: str
    path: str  # relativ zu root, mit "/" als Trenner
    extension: str
    size_bytes: int
    modified_at: datetime


def scan(root: Path) -> Iterator[FileRecord]:
    root = Path(root)
    stack = [root]
    while stack:
        current = stack.pop()
        with os.scandir(current) as it:
            for entry in it:
                if is_excluded(entry.name):
                    continue
                if entry.is_dir(follow_symlinks=False):
                    stack.append(Path(entry.path))
                elif entry.is_file(follow_symlinks=False):
                    st = entry.stat()
                    yield FileRecord(
                        name=entry.name,
                        path=Path(entry.path).relative_to(root).as_posix(),
                        extension=Path(entry.name).suffix.lower().lstrip("."),
                        size_bytes=st.st_size,
                        modified_at=datetime.fromtimestamp(st.st_mtime, tz=timezone.utc),
                    )