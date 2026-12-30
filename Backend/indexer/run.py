"""Startet einen Indexer-Lauf: python -m indexer.run (aus Backend/)."""
import sys
from pathlib import Path

from config import DUMMY_DRIVE_PATH
from indexer.scanner import scan
from indexer.storage import InMemoryStorage

REPO_ROOT = Path(__file__).resolve().parents[2]


def resolve_root(path: Path) -> Path:
    """Relative Pfade gelten ab dem Repo-Root, nicht ab dem Startverzeichnis."""
    return path if path.is_absolute() else REPO_ROOT / path


def run(root: Path, storage: InMemoryStorage) -> int:
    """Scannt root, speichert die Einträge und gibt deren Anzahl zurück."""
    if not root.is_dir():
        raise NotADirectoryError(f"Laufwerks-Root nicht gefunden: {root}")
    storage.upsert_files(scan(root))
    return len(storage.files)


def main() -> int:
    try:
        count = run(resolve_root(DUMMY_DRIVE_PATH), InMemoryStorage())
    except OSError as error:
        print(f"Indexer abgebrochen: {error}", file=sys.stderr)
        return 1
    print(f"{count} Dateien erfasst (noch nicht in der DB, siehe TPSE-20).")
    return 0


if __name__ == "__main__":
    sys.exit(main())