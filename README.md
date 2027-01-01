# BriefReady

> **Turn vague client requests into clear project requirements.**

BriefReady is an AI-powered web application designed to convert vague or incomplete client project requests into structured, actionable project briefs.

## Core Principle

**Never treat assumptions as confirmed information.**

BriefReady strictly separates:
- **Confirmed requirements** (explicitly stated by the client)
- **Unclear requirements** (ambiguous or underspecified details)
- **Missing requirements** (critical gaps not yet addressed)
- **Questions to ask the client**
- **A structured project brief**
- **A confirmation checklist** (all items unchecked until verified)

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js, Vite, Tailwind CSS v4, Lucide Icons |
| Backend | Python, FastAPI, Pydantic, python-dotenv |
| AI (Planned) | Provider-configurable LLM API |
| Version Control | Git & GitHub |

## Project Structure

```text
BRIEFREADY/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── requirements.txt
│   ├── main.py            # FastAPI app, CORS configuration, / and /health endpoints
│   ├── models.py          # Pydantic schemas (health check & future brief analysis)
│   ├── ai_service.py      # Provider-configurable AI service placeholder
│   └── prompts.py         # Isolated prompt templates and builder helper
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js     # Vite + React + Tailwind CSS v4 plugin config
    └── src/
        ├── main.jsx
        ├── index.css      # Tailwind v4 entry and theme font setup
        ├── App.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Hero.jsx
        │   ├── OutputOverview.jsx
        │   └── Footer.jsx
        └── services/
            └── api.js     # Backend health-check API helper
```

## Getting Started

### 1. Backend Setup (FastAPI)

From the project root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Endpoints available after startup:
- Root: `http://127.0.0.1:8000/`
- Health check: `http://127.0.0.1:8000/health`
- Interactive API docs: `http://127.0.0.1:8000/docs`

### 2. Frontend Setup (React + Vite)

Open a second terminal from the project root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend runs at: `http://localhost:5173`

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
| --- | --- | --- |
| `APP_ENV` | Runtime environment name | `development` |
| `APP_HOST` | Host interface for uvicorn | `127.0.0.1` |
| `APP_PORT` | Port for uvicorn | `8000` |
| `CORS_ORIGINS` | Comma-separated allowed frontend origins | `http://localhost:5173,http://127.0.0.1:5173` |
| `AI_PROVIDER` | Future LLM provider (`openai`, `anthropic`, `gemini`, etc.) | *(empty)* |
| `AI_MODEL` | Future LLM model identifier | *(empty)* |
| `AI_API_KEY` | Future LLM API key (never commit real keys) | *(empty)* |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL for the FastAPI backend | `http://localhost:8000` |

## Development Status

### Completed (Phase 1 — Foundation)
- Separate `frontend/` and `backend/` directory structure
- React + Vite + Tailwind CSS v4 frontend scaffold and responsive homepage
- FastAPI backend scaffold with `main.py`, `models.py`, `ai_service.py`, `prompts.py`, `requirements.txt`, and `.env.example`
- CORS middleware configured via environment variable
- Health-check endpoint (`GET /health`) wired to the navbar status indicator
- Root `.gitignore` and `README.md`

### Remaining (Upcoming Phases)
- Install frontend and backend dependencies locally
- Initialize Git repository (if not yet initialized) and connect to GitHub
- Implement provider-configurable LLM integration in `backend/ai_service.py`
- Add `POST /api/analyze` endpoint and connect it to the frontend intake form
- Build interactive structured results view and confirmation checklist UI
- Add export/copy options for briefs and client follow-up questions
- Add automated backend and frontend tests
