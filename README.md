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

Create the file `Backend/.env` with a login for local development (never commit it):

```
AUTH_USER=dev
AUTH_PASSWORD=dev
```

Without these values, nobody can log in. In production (HTTPS), also set `COOKIE_SECURE=true`.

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
