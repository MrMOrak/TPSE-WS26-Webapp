"""Vorläufige Speicherung, bis das DB-Schema (TPSE-20) steht."""
from typing import Iterable

from indexer.scanner import FileRecord


class InMemoryStorage:
    """Dummy: hält die Einträge nur im Speicher, Schlüssel ist der Pfad."""

    def __init__(self) -> None:
        self.files: dict[str, FileRecord] = {}

    def upsert_files(self, records: Iterable[FileRecord]) -> None:
        # TODO(TPSE-20): durch PostgreSQL-Upsert ersetzen (Konflikt auf path).
        for record in records:
            self.files[record.path] = record