"""Central configuration for the backend.

TPSE-47 will later load settings from a .env file. Until then, the values
below are plain constants so they can be moved there without other changes.
"""

# Maps a folder path (relative to the drive root) to its area.
# Keys use "/" as separator; matching is case-insensitive and the most
# specific (longest) matching prefix wins.
AREA_BY_PATH_PREFIX: dict[str, str] = {
    "01_Admin": "Admin",
    "02_Daten": "Research",
    "03_Lehre": "Teaching",
    "03_Lehre/Abschlussarbeiten": "Theses",
    "04_Projekte": "Research",
}

# Area returned when no prefix matches.
DEFAULT_AREA: str = "Other"
