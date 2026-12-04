import os
from fnmatch import fnmatch
from pathlib import Path

DUMMY_DRIVE_PATH = Path(os.getenv("DUMMY_DRIVE_PATH", "./data/FG_Laufwerk_Dummy1"))

# Vom Indexer übersprungen (Datei- und Ordnernamen, case-insensitive)
EXCLUDE_PATTERNS = [
    ".trash-*",      # Papierkorb (Linux)
    "thumbs.db",     # Windows-Thumbnails
    "~$*",           # Office-Sperrdateien
    ".powerfolder",  # Sync-Metadaten
    "*.lnk",         # Windows-Verknüpfungen
]


def is_excluded(name: str) -> bool:
    n = name.lower()
    return any(fnmatch(n, p) for p in EXCLUDE_PATTERNS)