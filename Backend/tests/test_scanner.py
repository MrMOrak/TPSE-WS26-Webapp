from indexer.scanner import scan


def test_scan_excludes_and_relative_paths(tmp_path):
    (tmp_path / "a").mkdir()
    (tmp_path / "a" / "doc.pdf").write_text("x")
    (tmp_path / "a" / "~$doc.docx").write_text("x")
    (tmp_path / "Thumbs.db").write_text("x")
    (tmp_path / "link.lnk").write_text("x")
    (tmp_path / ".Trash-1000").mkdir()
    (tmp_path / ".Trash-1000" / "old.txt").write_text("x")
    (tmp_path / ".PowerFolder").mkdir()
    (tmp_path / ".PowerFolder" / "cfg").write_text("x")

    records = list(scan(tmp_path))

    assert [r.path for r in records] == ["a/doc.pdf"]
    assert records[0].extension == "pdf"
    assert records[0].size_bytes == 1