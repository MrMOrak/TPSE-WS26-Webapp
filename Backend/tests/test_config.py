import pytest
from config import is_excluded


@pytest.mark.parametrize("name", [
    ".Trash-1000", "Thumbs.db", "THUMBS.DB", "~$Protokoll.docx",
    ".PowerFolder", "Verknüpfung.lnk", "Datei.LNK",
])
def test_excluded(name):
    assert is_excluded(name)


@pytest.mark.parametrize("name", [
    "Protokoll.docx", "Skript.pdf", "trash.txt", "lnk", "Ordner",
])
def test_not_excluded(name):
    assert not is_excluded(name)