from pathlib import PurePosixPath, PureWindowsPath

import pytest

from classification.area import derive_area
from config import DEFAULT_AREA

THESIS_PATH = "03_Lehre/Abschlussarbeiten/02_Bachelor_Thesis/2023_Person_L/Abgabe/Thesis_final.pdf"
LECTURE_PATH = "03_Lehre/Vorlesung/GeoAI/SoSe 2025/lecture_slides/intro.pdf"


@pytest.mark.parametrize(
    ("path", "expected"),
    [
        # real paths from the dummy drive, one or more per area
        ("01_Admin/Hardware/IP-Adressen/Inventar.xlsx", "Admin"),
        ("02_Daten/Messungen/run_01.csv", "Research"),
        (LECTURE_PATH, "Teaching"),
        (THESIS_PATH, "Theses"),
        ("04_Projekte/DFG_Projekt/antrag.docx", "Research"),
        # folder itself, without a file
        ("01_Admin", "Admin"),
        ("03_Lehre/Abschlussarbeiten", "Theses"),
    ],
)
def test_every_area(path, expected):
    assert derive_area(path) == expected


@pytest.mark.parametrize(
    ("path", "expected"),
    [
        (THESIS_PATH, "Theses"),
        # in 03_Lehre/Vorlesung the module comes before the semester
        (LECTURE_PATH, "Teaching"),
        # a file merely named like the subfolder is not the subfolder
        ("03_Lehre/Abschlussarbeiten.pdf", "Teaching"),
    ],
)
def test_more_specific_rule_wins(path, expected):
    assert derive_area(path) == expected


@pytest.mark.parametrize(
    "path",
    [
        THESIS_PATH,
        THESIS_PATH.lower(),
        THESIS_PATH.upper(),
        THESIS_PATH.replace("/", "\\"),
        "./" + THESIS_PATH,
        "/" + THESIS_PATH,
        ".\\" + THESIS_PATH.replace("/", "\\"),
        THESIS_PATH.replace("03_Lehre/", "03_Lehre//"),
    ],
)
def test_case_separators_and_leading_prefix_are_ignored(path):
    assert derive_area(path) == "Theses"


@pytest.mark.parametrize(
    "path",
    [
        PurePosixPath(THESIS_PATH),
        PureWindowsPath(THESIS_PATH.replace("/", "\\")),
    ],
)
def test_accepts_path_objects(path):
    assert derive_area(path) == "Theses"


@pytest.mark.parametrize(
    "path",
    [
        "05_Quellen/Literatur/paper.pdf",
        "06_Share/Austausch/notizen.txt",
        "03_LehreAlt/x.pdf",  # similar name, but a different folder
        "Archiv/03_Lehre/x.pdf",  # known folder not at drive root
        "",
        "/",
        "./",
    ],
)
def test_unknown_paths_return_default(path):
    assert derive_area(path) == DEFAULT_AREA == "Other"


def test_absolute_server_path_is_not_supported():
    # Documents current behaviour: paths must be relative to the drive root.
    # The caller has to strip the mount point ("/mnt/drive") first.
    assert derive_area("/mnt/drive/" + THESIS_PATH) == "Other"
    assert derive_area(THESIS_PATH) == "Theses"
