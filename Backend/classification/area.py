"""TPSE-64: derive the area ("Bereich") from a file path."""

import os

from config import AREA_BY_PATH_PREFIX, DEFAULT_AREA


def _split_path(path: str) -> list[str]:
    """Split a path into lower-cased folder names.

    Accepts "/" and "\\" as separators and ignores leading "/" or "./"
    as well as empty and "." segments.
    """
    normalized = path.replace("\\", "/")
    return [part.lower() for part in normalized.split("/") if part not in ("", ".")]


def derive_area(path: str | os.PathLike[str]) -> str:
    """Return the area for a file path.

    The path must be RELATIVE TO THE DRIVE ROOT, i.e. its first folder is
    one of the top-level drive folders such as "03_Lehre". A leading "/"
    or "./" is ignored, so "/03_Lehre/..." works. An absolute server path
    like "/mnt/drive/03_Lehre/..." does NOT work: its first folder is
    "mnt", so it silently returns DEFAULT_AREA. Strip the drive mount
    point before calling this function.

    Accepts str and os.PathLike (e.g. pathlib.Path), "/" or "\\" as
    separators, and matches folder names case-insensitively. The most
    specific matching prefix wins, e.g. "03_Lehre/Abschlussarbeiten/..."
    -> "Theses" rather than "Teaching". Unknown or empty paths return
    DEFAULT_AREA ("Other").
    """
    segments = _split_path(os.fspath(path))

    best_area = DEFAULT_AREA
    best_length = 0
    for prefix, area in AREA_BY_PATH_PREFIX.items():
        prefix_segments = _split_path(prefix)
        length = len(prefix_segments)
        if length > best_length and segments[:length] == prefix_segments:
            best_area = area
            best_length = length
    return best_area
