"""Provider-agnostic AI service placeholder for BriefReady.

AI integration is intentionally deferred to the next development phase.
Configuration is read exclusively from environment variables so API keys
are never hardcoded in source control.
"""

from dataclasses import dataclass
import os
from typing import Optional

from models import AnalyzeRequest, AnalyzeResponse


@dataclass(frozen=True)
class AIProviderStatus:
    """Safe, non-secret metadata describing the current AI configuration."""

    provider: Optional[str]
    model: Optional[str]
    configured: bool


def get_ai_provider_status() -> AIProviderStatus:
    """Return provider configuration state without exposing any API key."""
    provider = os.getenv("AI_PROVIDER", "").strip().lower() or None
    model = os.getenv("AI_MODEL", "").strip() or None
    api_key = os.getenv("AI_API_KEY", "").strip()

    return AIProviderStatus(
        provider=provider,
        model=model,
        configured=bool(provider and api_key),
    )


async def analyze_client_request(request: AnalyzeRequest) -> AnalyzeResponse:
    """Placeholder for future LLM-powered client request analysis.

    A provider adapter (e.g., OpenAI, Anthropic, Gemini, or another compatible
    LLM API) will be plugged in here using the prompts from `prompts.py` and
    validated against `AnalyzeResponse`.
    """
    _ = request
    raise NotImplementedError(
        "AI analysis is not implemented yet. Configure a provider adapter in "
        "backend/ai_service.py during the AI integration phase."
    )
