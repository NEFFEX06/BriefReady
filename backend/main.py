"""Entry point for the BriefReady FastAPI backend."""

from datetime import datetime, timezone
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Load backend/.env before importing local modules or reading settings,
# regardless of the terminal's current working directory.
ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH, override=False)

from ai_service import (  # noqa: E402
    AIServiceError,
    analyze_client_request,
    get_ai_provider_status,
)
from models import AnalyzeRequest, AnalyzeResponse, HealthResponse  # noqa: E402

APP_NAME = "BriefReady API"
APP_VERSION = "0.3.0"
APP_ENV = os.getenv("APP_ENV", "development").strip() or "development"


def _parse_cors_origins(raw_origins: str) -> list[str]:
    """Parse a comma-separated CORS_ORIGINS env var into a clean origin list."""
    origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
    return origins or ["http://localhost:5173", "http://127.0.0.1:5173"]


cors_origins = _parse_cors_origins(
    os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
)

app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description=(
        "Backend API for BriefReady — turn vague client requests into clear "
        "project requirements."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/", tags=["General"])
def read_root() -> dict[str, str]:
    """Basic service metadata endpoint."""
    return {
        "service": APP_NAME,
        "version": APP_VERSION,
        "tagline": "Turn vague client requests into clear project requirements.",
        "docs": "/docs",
        "health": "/health",
        "analyze": "/analyze",
    }


@app.get("/health", response_model=HealthResponse, tags=["Health"])
def health_check() -> HealthResponse:
    """Return service health and safe AI configuration metadata."""
    ai_status = get_ai_provider_status()
    return HealthResponse(
        status="ok",
        service=APP_NAME,
        version=APP_VERSION,
        environment=APP_ENV,
        ai_provider=ai_status.provider,
        ai_model=ai_status.model,
        ai_timeout_seconds=ai_status.timeout_seconds,
        ai_configured=ai_status.configured,
        timestamp=datetime.now(timezone.utc),
    )


@app.post("/analyze", response_model=AnalyzeResponse, tags=["Analysis"])
async def analyze_request(request: AnalyzeRequest) -> AnalyzeResponse:
    """Analyze a client project request using the configured AI provider."""
    try:
        return await analyze_client_request(request)
    except AIServiceError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.message,
        ) from exc
