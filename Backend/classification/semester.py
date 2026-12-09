"""derive the semester from a file path."""

import os
import re
from dataclasses import dataclass
from typing import Literal

from classification.paths import split_path

Term = Literal["SoSe", "WiSe"]

# Marker words, longest first so "wintersemester" is not read as "ws".
# A marker must not touch another letter: "ws" in "News" or "ss" in
# "Klassen" is not a semester, but "WS24" and "2024SS" are.
_MARKER = re.compile(
    r"(?<![^\W\d_])(wintersemester|sommersemester|wise|sose|ws|ss)(?![^\W\d_])"
)
_TERM_BY_MARKER: dict[str, Term] = {
    "wintersemester": "WiSe",
    "wise": "WiSe",
    "ws": "WiSe",
    "sommersemester": "SoSe",
    "sose": "SoSe",
    "ss": "SoSe",
}
# Year candidates: runs of exactly 2 or 4 digits. Other numbers in a folder
# name (e.g. the "1" in "Fernerkundung_1_SoSe_2025") are ignored.
_NUMBER = re.compile(r"(?<!\d)(\d{2}|\d{4})(?!\d)")

# Four digits in this range are read as one full year ("2021"); anything
# else after a WiSe marker is read as two short years ("2223" -> 2022/23).
_MIN_YEAR = 2000
_MAX_YEAR = 2099


@dataclass(frozen=True, order=True)
class Semester:
    """A semester, e.g. WiSe 2018/19 or SoSe 2019.

    Sorting is chronological: by start year first, and within the same year
    "SoSe" (April) comes before "WiSe" (October), because "SoSe" < "WiSe"
    alphabetically. This relies on the field order below.
    """

    start_year: int
    term: Term

    @property
    def name(self) -> str:
        """Unified name, also valid as a folder name: "WiSe_2018_19", "SoSe_2019"."""
        if self.term == "SoSe":
            return f"SoSe_{self.start_year}"
        return f"WiSe_{self.start_year}_{(self.start_year + 1) % 100:02d}"


def derive_semester(path: str | os.PathLike[str]) -> Semester | None:
    """Return the semester for a file path, or None if none is found.

    Every folder name and the file name (without extension) is checked.
    Rules:
    - A semester needs a marker (WiSe, SoSe, WS, SS, Wintersemester,
      Sommersemester; any case) plus a year. A bare year such as "2024" or
      "2018-06-18" is not a semester.
    - The most specific match wins: the file name first, then the closest
      folder, up to the top folder (same idea as derive_area).
    - A winter semester with one year means its start year:
      "WiSe_2023" -> WiSe 2023/24.
    - Two-digit years are 20xx: "SoSe25" -> SoSe 2025.
    - A winter semester with two years must have consecutive years
      ("2018-19", "2019_2020", "WiSe_2223"), otherwise it is not recognised.
    - Unrecognised paths return None ("unknown"), never an error.
    """
    segments = split_path(os.fspath(path))
    if segments:
        segments[-1] = os.path.splitext(segments[-1])[0]
    for segment in reversed(segments):
        semester = _parse_segment(segment)
        if semester is not None:
            return semester
    return None


def _parse_segment(segment: str) -> Semester | None:
    """Parse one lower-cased folder or file name, e.g. "2018-19-wise"."""
    markers = _MARKER.findall(segment)
    if len(markers) != 1:
        return None  # no marker, or several (ambiguous)
    term = _TERM_BY_MARKER[markers[0]]
    numbers = _NUMBER.findall(_MARKER.sub(" ", segment))

    if len(numbers) == 1:
        return _from_one_number(numbers[0], term)
    if len(numbers) == 2 and term == "WiSe":
        return _from_two_numbers(numbers[0], numbers[1])
    return None


def _from_one_number(number: str, term: Term) -> Semester | None:
    if len(number) == 2:  # "25"
        return Semester(2000 + int(number), term)
    year = int(number)
    if _MIN_YEAR <= year <= _MAX_YEAR:  # "2025"
        return Semester(year, term)
    if term == "WiSe":  # "2223" -> 2022/23
        return _from_two_numbers(number[:2], number[2:])
    return None


def _from_two_numbers(first: str, second: str) -> Semester | None:
    start = int(first) if len(first) == 4 else 2000 + int(first)
    if not _MIN_YEAR <= start <= _MAX_YEAR:
        return None
    if int(second) % 100 != (start + 1) % 100:
        return None  # not consecutive, e.g. "2019-2021"
    if len(second) == 4 and int(second) != start + 1:
        return None
    return Semester(start, "WiSe")