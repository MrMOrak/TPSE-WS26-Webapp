"""Derive the area ("Bereich") from a file path."""

import os

from classification.paths import split_path
from config import AREA_BY_PATH_PREFIX, DEFAULT_AREA


def derive_area(path: str | os.PathLike[str]) -> str:
    """Return the area for a path relative to the drive root.

    Example: "03_Lehre/Abschlussarbeiten/x.pdf" -> "Theses".
    Unknown paths, including ones that still contain the mount point
    ("/mnt/drive/..."), return DEFAULT_AREA.
    """
    segments = split_path(os.fspath(path))

    best_area = DEFAULT_AREA
    best_length = 0
    for prefix, area in AREA_BY_PATH_PREFIX.items():
        prefix_segments = split_path(prefix)
        length = len(prefix_segments)
        if length > best_length and segments[:length] == prefix_segments:
            best_area = area
            best_length = length
    return best_area
