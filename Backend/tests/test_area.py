import pytest

from classification.area import derive_area
from config import DEFAULT_AREA


@pytest.mark.parametrize(
    ("path", "expected"),
    [
        # every area
        ("01_Admin/Haushalt/Budget_2024.xlsx", "Admin"),
        ("02_Daten/Messungen/run_01.csv", "Research"),
        ("03_Lehre/SoSe_2025/Vorlesung/folien.pdf", "Teaching"),
        ("03_Lehre/Abschlussarbeiten/Mueller_BA/arbeit.pdf", "Theses"),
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
        ("03_Lehre/Abschlussarbeiten/x.pdf", "Theses"),
        ("03_Lehre/WiSe_2223/x.pdf", "Teaching"),
        # a file merely named like the subfolder is not the subfolder
        ("03_Lehre/Abschlussarbeiten.pdf", "Teaching"),
    ],
)
def test_more_specific_rule_wins(path, expected):
    assert derive_area(path) == expected


@pytest.mark.parametrize(
    "path",
    [
        "03_Lehre/Abschlussarbeiten/a.pdf",
        "03_lehre/abschlussarbeiten/a.pdf",
        "03_LEHRE/ABSCHLUSSARBEITEN/a.pdf",
        "03_Lehre\\Abschlussarbeiten\\a.pdf",
        "./03_Lehre/Abschlussarbeiten/a.pdf",
        "/03_Lehre/Abschlussarbeiten/a.pdf",
        ".\\03_lehre\\Abschlussarbeiten\\a.pdf",
        "03_Lehre//Abschlussarbeiten/a.pdf",
    ],
)
def test_case_separators_and_leading_prefix_are_ignored(path):
    assert derive_area(path) == "Theses"


@pytest.mark.parametrize(
    "path",
    [
        "05_Sonstiges/notizen.txt",
        "Privat/foto.jpg",
        "03_LehreAlt/x.pdf",  # similar name, but a different folder
        "Archiv/03_Lehre/x.pdf",  # known folder not at drive root
        "",
        "/",
        "./",
    ],
)
def test_unknown_paths_return_default(path):
    assert derive_area(path) == DEFAULT_AREA == "Other"
