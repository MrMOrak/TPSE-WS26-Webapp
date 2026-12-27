# TPSE-WS26-Webapp

This project aims to create a file management system in the form of a web-based platform for the Geodesy department at TU Darmstadt. It helps staff organise, find and manage teaching materials, theses, administrative lists and research data.

> **Status:** Project kickoff: frontend and backend are running as "Hello World".

## Prerequisites

- Git
- Node.js (LTS) with npm
- Python 3.11 or newer with pip
- Docker Version 4.100.1 or newer

## Install

```bash
git clone https://github.com/MrMOrak/TPSE-WS26-Webapp.git
cd TPSE-WS26-Webapp
```

Backend:

```bash
cd Backend
python3 -m venv .venv            # Windows: py -m venv .venv
source .venv/bin/activate        # Windows (cmd): .venv\Scripts\activate
                                 # Windows (PowerShell): .venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create your local environment file from the template (run in `Backend/`):

```bash
cp .env-example .env
```

Then fill in the values in `Backend/.env`. You get them from the team, not from this repository. Never commit `.env`.

Frontend:

```bash
cd WebApp
npm install
```

## Usage

###### Without Docker

Start backend and frontend in two separate terminals.

Backend (FastAPI), from `Backend/`:

```bash
uvicorn main:app --reload
```

Runs at http://localhost:8000 and all routes require a login and return `401` without one.

Frontend (Next.js), from `WebApp/`:

```bash
npm run dev
```

Runs at http://localhost:3000 and shows the "Hello World" page.

Production build of the frontend: `npm run build` followed by `npm run start`.

#### Using Docker

Make sure Docker is installed and running.

Add .env file from .env-example and add our credentials into the variables. 
Password should not include special characters.

Full application, from the project root `./`:

```bash
docker compose up
```

Starts the database, frontend, and backend.

- Frontend: http://localhost:3000
- Backend: http://localhost:8000

## Dummy Drive

For development, the indexer works on a dummy copy of the department's file share (TPSE-49). The data is **not** part of the repository (`data/` and `*.zip` are git-ignored).

### Setup

1. Get `FG_Laufwerk_Dummy.zip` from the team.
2. Unzip it into `data/` in the repository root:

   ```bash
   mkdir -p data
   unzip FG_Laufwerk_Dummy.zip -d data/
   ```

3. The archive contains a folder named `FG_Laufwerk_Dummy`. The resulting path must be `data/FG_Laufwerk_Dummy` (about 1,700 files and 1,260 folders).

### Configuration

| Setting | Value |
| --- | --- |
| Environment variable | `DUMMY_DRIVE_PATH` |
| Default (local, without Docker) | `./data/FG_Laufwerk_Dummy` |
| Docker | `/data/FG_Laufwerk_Dummy` (`./data` is mounted read-only to `/data`) |

To use a different location locally, set the variable, e.g. `export DUMMY_DRIVE_PATH=~/data/FG_Laufwerk_Dummy`.

With Docker, the path is read from `.env` (`DUMMY_DRIVE_PATH`, default `/data/FG_Laufwerk_Dummy`).
Without Docker, the backend does not read `.env` yet (planned in TPSE-47); it uses the default from `Backend/config.py` or the value of `export DUMMY_DRIVE_PATH=...`.

### Switching to the real drive
`DUMMY_DRIVE_PATH` points to the dummy drive by default. To index the real
drive later, set the variable in `.env` to the real path (for Docker: mount
it as a volume in `docker-compose.yml` and use the container path).
No code change in `config.py` is needed.

### Exclusion rules

File and folder names matching these patterns are skipped by the indexer. Matching is case-insensitive and applies to the name only, not the full path (see `is_excluded` in `Backend/config.py`).

| Pattern | Reason |
| --- | --- |
| `.Trash-*` | Linux trash folders |
| `Thumbs.db` | Windows thumbnails |
| `~$*` | Office lock files |
| `.PowerFolder` | Sync metadata |
| `*.lnk` | Windows shortcuts |

## Tech Stack

| Layer                    | Technology                |
|--------------------------|---------------------------|
| Frontend (Presentation)  | TypeScript, React (Next.js) |
| Backend (Logic)          | Python (FastAPI)          |
| Database                 | PostgreSQL, search index  |
| Containerization         | Docker, Docker Compose          |

Monolithic web app with a layered architecture.

## Team

| Name                  | Mail                                                  |
|-----------------------|-------------------------------------------------------|
| Marcus Orak           | marcus.orak@stud.tu-darmstadt.de                      |
| Henriette Ulrich      | henriette.ulrich@stud.tu-darmstadt.de                 |
| Maria Angelina Rassino | maria_angelica.rassino@stud.tu-darmstadt.de          |
| Maximilian Manikowski | maximilian.manikowski@stud.tu-darmstadt.de            |
| Nicholas White        | nicholas.white@stud.tu-darmstadt.de                   |

## Reviews

The master branch is protected and can only be altered by issuing a pull-request. 
The PR is checked in accordance with these [criteria](./.github/pull_request_template.md).
[Contribution guideline](./documentation/CONTRIBUTION.md).

## License

[MIT](https://opensource.org/licenses/MIT)
