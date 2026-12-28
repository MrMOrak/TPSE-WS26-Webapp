from pathlib import PurePosixPath, PureWindowsPath

import pytest

from classification.semester import Semester, derive_semester

LECTURE_PATH = "03_Lehre/Vorlesung/GeoAI/SoSe 2025/lecture_slides/Vortrag.pptx"


@pytest.mark.parametrize(
    ("folder", "expected"),
    [
        # the variants named in the ticket
        ("SoSe_2019", "SoSe_2019"),
        ("SoSe 2025", "SoSe_2025"),
        ("2018-19-WiSe", "WiSe_2018_19"),
        ("WiSe_2223", "WiSe_2022_23"),
        ("2022_SoSe", "SoSe_2022"),
        ("2015-WiSe", "WiSe_2015_16"),
        # further variants from the dummy drive
        ("2002_SS", "SoSe_2002"),
        ("2019-SS", "SoSe_2019"),
        ("2024SS", "SoSe_2024"),
        ("SoSe25", "SoSe_2025"),
        ("2022_SoSE", "SoSe_2022"),
        ("2003_WS", "WiSe_2003_04"),
        ("WiSe_2023", "WiSe_2023_24"),
        ("WiSe2021", "WiSe_2021_22"),
        ("2019-2020-WS", "WiSe_2019_20"),
        ("2020_2021-WS", "WiSe_2020_21"),
        ("2023_24_WiSE", "WiSe_2023_24"),
        ("WiSe_2019_20", "WiSe_2019_20"),
        ("WS2021_22", "WiSe_2021_22"),
        ("WiSe_2526", "WiSe_2025_26"),
        ("TPSE 25 WiSe", "WiSe_2025_26"),
        ("Übungen_FuB_WS24_mit_tuid", "WiSe_2024_25"),
        # spelled out
        ("Wintersemester 2024_25", "WiSe_2024_25"),
        ("Sommersemester 2024", "SoSe_2024"),
    ],
)
def test_recognises_and_unifies_folder_names(folder, expected):
    semester = derive_semester(f"03_Lehre/Vorlesung/Modul/{folder}/file.pdf")
    assert semester is not None
    assert semester.name == expected


@pytest.mark.parametrize(
    "path",
    [
        # real dummy-drive folders that only look like semesters
        "02_Daten/TB14-2015-16/x.las",
        "02_Daten/ALS1-2007-2014/x.las",
        "04_Projekte/2024-11-15_Python/script.py",
        "04_Projekte/2021_Bahn_Wassergrenze/x.tif",
        "05_Quellen/Erdas Imagine 2018/setup.exe",
        "06_Share/News/info.txt",
        "06_Share/Windows/x.txt",
        "06_Share/SAR Sommerschule 2022/x.pdf",
        # marker without a usable year, or several markers
        "03_Lehre/WiSe/x.pdf",
        "03_Lehre/WiSe_alt/x.pdf",
        "03_Lehre/SoSe_2024_und_WiSe_2024/x.pdf",
        # winter semester years that are not consecutive
        "03_Lehre/2019-2021-WS/x.pdf",
        "03_Lehre/WiSe_2019_21/x.pdf",
        "03_Lehre/2019_2120-WS/x.pdf",  # 2120 is not 2020
        # years outside 2000-2099
        "03_Lehre/SoSe_2223/x.pdf",
        "03_Lehre/WiSe_1850_51/x.pdf",
        # a summer semester has only one year
        "03_Lehre/SoSe_2019_20/x.pdf",
        # empty paths
        "",
        "/",
    ],
)
def test_unrecognised_paths_return_none(path):
    assert derive_semester(path) is None


def test_most_specific_match_wins():
    folder_only = "03_Lehre/Vorlesung/GeoAI/SoSe 2025/Altklausuren/WS24/Klausur.pdf"
    assert derive_semester(folder_only).name == "WiSe_2024_25"
    with_file_name = "03_Lehre/SoSe 2025/WS24/Klausur_SoSe23.pdf"
    assert derive_semester(with_file_name).name == "SoSe_2023"


def test_semester_from_file_name_and_extension_is_ignored():
    assert derive_semester("x/ExamPCV_SS26_Musterlösung.docx").name == "SoSe_2026"
    # the extension of a file is not read as part of its name
    assert derive_semester("x/Notizen.ws24") is None


def test_folder_further_up_is_used_when_closer_ones_have_none():
    assert derive_semester(LECTURE_PATH).name == "SoSe_2025"


@pytest.mark.parametrize(
    "path",
    [
        LECTURE_PATH.upper(),
        LECTURE_PATH.replace("/", "\\"),
        "./" + LECTURE_PATH,
        PurePosixPath(LECTURE_PATH),
        PureWindowsPath(LECTURE_PATH.replace("/", "\\")),
    ],
)
def test_case_separators_and_path_objects(path):
    assert derive_semester(path) == Semester(2025, "SoSe")

def test_semesters_sort_chronologically():
    unsorted = [Semester(2019, "WiSe"), Semester(2018, "WiSe"), Semester(2019, "SoSe")]
    assert sorted(unsorted) == [
        Semester(2018, "WiSe"),
        Semester(2019, "SoSe"),
        Semester(2019, "WiSe"),
    ]