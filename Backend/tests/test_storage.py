from indexer.scanner import FileRecord
from indexer.storage import InMemoryStorage


def test_second_run_creates_no_duplicates():
    storage = InMemoryStorage()
    record = FileRecord(
        name="a.txt",
        path="a.txt",
        extension="txt",
        size_bytes=1,
        modified_at=None,
    )
    storage.upsert_files([record])
    storage.upsert_files([record])
    assert len(storage.files) == 1