"""Helpers for working with drive paths, shared by all classifiers."""


def split_path(path: str) -> list[str]:
    """Split a path into lower-cased folder names.

    Accepts "/" and "\\" as separators and ignores leading "/" or "./"
    as well as empty and "." segments.
    """
    normalized = path.replace("\\", "/")
    return [part.lower() for part in normalized.split("/") if part not in ("", ".")]

