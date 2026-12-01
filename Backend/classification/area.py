"""TPSE-64: derive the area ("Bereich") from a file path."""

from config import AREA_BY_PATH_PREFIX, DEFAULT_AREA


def _split_path(path: str) -> list[str]:
    """Split a path into lower-cased folder names.

    Accepts "/" and "\\" as separators and ignores leading "/" or "./"
    as well as empty and "." segments.
    """
    normalized = path.replace("\\", "/")
    return [part.lower() for part in normalized.split("/") if part not in ("", ".")]


def derive_area(path: str) -> str:
    """Return the area for a path relative to the drive root.

    The most specific matching prefix wins, e.g.
    "03_Lehre/Abschlussarbeiten/..." -> "Theses" rather than "Teaching".
    Unknown or empty paths return DEFAULT_AREA ("Other").
    """
    segments = _split_path(path)

    best_area = DEFAULT_AREA
    best_length = 0
    for prefix, area in AREA_BY_PATH_PREFIX.items():
        prefix_segments = _split_path(prefix)
        length = len(prefix_segments)
        if length > best_length and segments[:length] == prefix_segments:
            best_area = area
            best_length = length
    return best_area
