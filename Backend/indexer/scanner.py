import os
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterator

EXCLUDED_DIR_PREFIXES = (".Trash-",)
EXCLUDED_DIRS = {".PowerFolder"}
EXCLUDED_FILES = {"Thumbs.db"}
EXCLUDED_FILE_PREFIXES = ("~$",)
EXCLUDED_EXTENSIONS = {".lnk"}


@dataclass(frozen=True)
class FileRecord:
    name: str
    path: str  # relativ zu root, mit "/" als Trenner
    extension: str
    size_bytes: int
    modified_at: datetime


def _skip_dir(name: str) -> bool:
    return name in EXCLUDED_DIRS or name.startswith(EXCLUDED_DIR_PREFIXES)


def _skip_file(name: str) -> bool:
    return (
        name in EXCLUDED_FILES
        or name.startswith(EXCLUDED_FILE_PREFIXES)
        or Path(name).suffix.lower() in EXCLUDED_EXTENSIONS
    )


def scan(root: Path) -> Iterator[FileRecord]:
    root = Path(root)
    stack = [root]
    while stack:
        current = stack.pop()
        with os.scandir(current) as it:
            for entry in it:
                if entry.is_dir(follow_symlinks=False):
                    if not _skip_dir(entry.name):
                        stack.append(Path(entry.path))
                elif entry.is_file(follow_symlinks=False):
                    if _skip_file(entry.name):
                        continue
                    st = entry.stat()
                    yield FileRecord(
                        name=entry.name,
                        path=Path(entry.path).relative_to(root).as_posix(),
                        extension=Path(entry.name).suffix.lower().lstrip("."),
                        size_bytes=st.st_size,
                        modified_at=datetime.fromtimestamp(st.st_mtime, tz=timezone.utc),
                    )