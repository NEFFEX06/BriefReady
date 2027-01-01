"""Google Gemini AI service for BriefReady.

Configuration is read exclusively from environment variables loaded from
`backend/.env` so API keys are never hardcoded, logged, or exposed.
"""

from dataclasses import dataclass
import json
import os
from pathlib import Path
import re
from typing import Optional

from dotenv import load_dotenv
from google import genai
from google.genai import errors as genai_errors
from google.genai import types as genai_types
import httpx2
from pydantic import ValidationError

from models import (
    AnalyzeRequest,
    AnalyzeResponse,
    ChecklistItem,
    ClarificationQuestion,
    GeminiAnalysisPayload,
    RequirementItem,
    StructuredProjectBrief,
)
from prompts import SYSTEM_PROMPT, build_analysis_prompt


# Load backend/.env reliably regardless of terminal working directory or import order.
ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH, override=False)

DEFAULT_TIMEOUT_SECONDS = 45
MIN_TIMEOUT_SECONDS = 5
MAX_TIMEOUT_SECONDS = 180
MIN_MEANINGFUL_CHARS = 15
MIN_MEANINGFUL_WORDS = 3


class AIServiceError(Exception):
    """Base error class for AI service failures."""

    def __init__(self, message: str, status_code: int = 502) -> None:
        super().__init__(message)
        self.message = message
        self.status_code = status_code


class AIConfigurationError(AIServiceError):
    """Raised when provider, model, or API key configuration is missing/invalid."""

    def __init__(self, message: str) -> None:
        super().__init__(message, status_code=503)


class AIRateLimitError(AIServiceError):
    """Raised when the AI provider returns a rate limit or quota error."""

    def __init__(self, message: str) -> None:
        super().__init__(message, status_code=429)


class AINetworkError(AIServiceError):
    """Raised when the AI provider cannot be reached due to network/timeout errors."""

    def __init__(self, message: str) -> None:
        super().__init__(message, status_code=504)


class AIInvalidResponseError(AIServiceError):
    """Raised when the AI provider returns empty, malformed, or invalid JSON."""

    def __init__(self, message: str) -> None:
        super().__init__(message, status_code=502)


class AIProviderError(AIServiceError):
    """Raised for other upstream AI provider API errors."""

    def __init__(self, message: str, status_code: int = 502) -> None:
        super().__init__(message, status_code=status_code)


@dataclass(frozen=True)
class AIProviderStatus:
    """Safe, non-secret metadata describing the current AI configuration."""

    provider: Optional[str]
    model: Optional[str]
    timeout_seconds: int
    configured: bool


def _read_timeout_seconds() -> int:
    """Parse AI_TIMEOUT_SECONDS safely and clamp to a sensible range."""
    raw = os.getenv("AI_TIMEOUT_SECONDS", "").strip()
    if not raw:
        return DEFAULT_TIMEOUT_SECONDS
    try:
        parsed = int(raw)
    except ValueError:
        return DEFAULT_TIMEOUT_SECONDS
    return max(MIN_TIMEOUT_SECONDS, min(MAX_TIMEOUT_SECONDS, parsed))


def _read_config() -> tuple[Optional[str], Optional[str], Optional[str], int]:
    """Read provider, model, API key, and timeout from environment variables."""
    provider = os.getenv("AI_PROVIDER", "").strip().lower() or None
    model = os.getenv("AI_MODEL", "").strip() or None
    api_key = os.getenv("AI_API_KEY", "").strip() or None
    timeout_seconds = _read_timeout_seconds()
    return provider, model, api_key, timeout_seconds


def get_ai_provider_status() -> AIProviderStatus:
    """Return provider configuration state without exposing any API key."""
    provider, model, api_key, timeout_seconds = _read_config()
    supported = provider == "gemini"
    return AIProviderStatus(
        provider=provider,
        model=model,
        timeout_seconds=timeout_seconds,
        configured=bool(supported and model and api_key),
    )


def _is_too_short_request(text: str) -> bool:
    """Return True when a request is too short to contain meaningful project scope."""
    words = re.findall(r"\b\w+\b", text)
    return len(text) < MIN_MEANINGFUL_CHARS or len(words) < MIN_MEANINGFUL_WORDS


def _build_too_short_response(
    original_request: str,
    provider: Optional[str],
    model: Optional[str],
) -> AnalyzeResponse:
    """Return an honest, non-fabricated response for ultra-short requests."""
    notice = (
        "This request is too short to identify reliable project requirements, "
        "deliverables, scope boundaries, or constraints. Please include the project "
        "type and goal, key pages or features, target users, timeline, and budget "
        "expectations before requesting an estimate."
    )
    return AnalyzeResponse(
        original_request=original_request,
        provider=provider or "gemini",
        model=model or "not-invoked",
        request_quality="too_short",
        insufficiency_notice=notice,
        confirmed_requirements=[],
        confirmed_deliverables=[],
        requested_features=[],
        deadlines_and_constraints=[],
        responsibilities_mentioned=[],
        technical_requirements=[],
        unclear_requirements=[
            RequirementItem(
                id="unc-1",
                summary="Insufficient project detail provided",
                source_excerpt=original_request,
                notes="The message does not describe concrete scope, features, or goals.",
            )
        ],
        missing_decisions=[
            RequirementItem(
                id="miss-1",
                summary="Project goal and target audience",
                notes="Not specified in the submitted message.",
            ),
            RequirementItem(
                id="miss-2",
                summary="Required pages, deliverables, and core features",
                notes="Not specified in the submitted message.",
            ),
            RequirementItem(
                id="miss-3",
                summary="Timeline, deadlines, and budget range",
                notes="Not specified in the submitted message.",
            ),
            RequirementItem(
                id="miss-4",
                summary="Technical requirements and responsibilities",
                notes="Not specified in the submitted message.",
            ),
        ],
        potential_contradictions=[],
        deliverables_checklist=[],
        client_questions=[
            ClarificationQuestion(
                id="q-1",
                category="Scope",
                question="What kind of project are you building, and what problem should it solve for your users?",
            ),
            ClarificationQuestion(
                id="q-2",
                category="Deliverables",
                question="Which specific pages, features, or deliverables do you expect in the initial version?",
            ),
            ClarificationQuestion(
                id="q-3",
                category="Timeline & Budget",
                question="Do you have a target launch date or budget range in mind?",
            ),
            ClarificationQuestion(
                id="q-4",
                category="Responsibilities",
                question="Will you be providing content, branding, and designs, or should those be included in scope?",
            ),
        ],
        structured_brief=StructuredProjectBrief(
            overview="Not specified",
            objectives="Not specified",
            scope="Not specified",
            deliverables="Not specified",
            features="Not specified",
            constraints="Not specified",
            timeline="Not specified",
            responsibilities="Not specified",
            definition_of_done="Not specified",
        ),
    )


def _normalize_brief_field(value: Optional[str]) -> str:
    cleaned = (value or "").strip()
    return cleaned if cleaned else "Not specified"


def _verify_quote(quote: Optional[str], original_text: str) -> tuple[Optional[str], bool]:
    """Return the exact substring from original_text if matched, else (None, False)."""
    if not quote:
        return None, True

    candidate = quote.strip().strip('"').strip("'").strip()
    if not candidate:
        return None, True

    if candidate in original_text:
        return candidate, True

    match = re.search(re.escape(candidate), original_text, flags=re.IGNORECASE)
    if match:
        return match.group(0), True

    return None, False


def _sanitize_requirements(
    items: list[RequirementItem],
    prefix: str,
    original_text: str,
    allow_quotes: bool,
) -> list[RequirementItem]:
    sanitized: list[RequirementItem] = []
    for index, item in enumerate(items, start=1):
        summary = item.summary.strip()
        if not summary:
            continue

        notes = (item.notes or "").strip() or None
        excerpt: Optional[str] = None
        if allow_quotes and item.source_excerpt:
            verified, is_exact = _verify_quote(item.source_excerpt, original_text)
            excerpt = verified
            if not is_exact:
                suffix = "AI excerpt could not be matched verbatim against the original request."
                notes = f"{notes} {suffix}".strip() if notes else suffix

        sanitized.append(
            RequirementItem(
                id=f"{prefix}-{index}",
                summary=summary,
                source_excerpt=excerpt,
                notes=notes,
            )
        )
    return sanitized


def _sanitize_deliverables(items: list[ChecklistItem]) -> list[ChecklistItem]:
    sanitized: list[ChecklistItem] = []
    for index, item in enumerate(items, start=1):
        label = item.item.strip()
        if not label:
            continue
        sanitized.append(
            ChecklistItem(
                id=f"del-{index}",
                category=(item.category or "").strip() or "General",
                item=label,
                # Never treat AI output as already signed off by the client.
                confirmed=False,
                notes=(item.notes or "").strip() or None,
            )
        )
    return sanitized


def _sanitize_questions(items: list[ClarificationQuestion]) -> list[ClarificationQuestion]:
    sanitized: list[ClarificationQuestion] = []
    for index, item in enumerate(items, start=1):
        text = item.question.strip()
        if not text:
            continue
        sanitized.append(
            ClarificationQuestion(
                id=f"q-{index}",
                category=(item.category or "").strip() or "General",
                question=text,
            )
        )
    return sanitized


def _build_validated_response(
    raw_text: Optional[str],
    original_request: str,
    provider: str,
    model: str,
) -> AnalyzeResponse:
    """Parse and strictly validate Gemini JSON output into AnalyzeResponse."""
    if not raw_text or not raw_text.strip():
        raise AIInvalidResponseError("Gemini returned an empty response.")

    cleaned_text = raw_text.strip()
    if cleaned_text.startswith("```"):
        cleaned_text = re.sub(r"^```(?:json)?\s*", "", cleaned_text)
        cleaned_text = re.sub(r"\s*```$", "", cleaned_text)

    try:
        parsed_json = json.loads(cleaned_text)
    except json.JSONDecodeError as exc:
        raise AIInvalidResponseError(
            "Gemini returned invalid JSON that could not be parsed."
        ) from exc

    if not isinstance(parsed_json, dict):
        raise AIInvalidResponseError(
            "Gemini returned an unexpected JSON structure (expected an object)."
        )

    try:
        payload = GeminiAnalysisPayload.model_validate(parsed_json)
    except ValidationError as exc:
        raise AIInvalidResponseError(
            "Gemini output did not match the required BriefReady schema."
        ) from exc

    brief = StructuredProjectBrief(
        overview=_normalize_brief_field(payload.structured_brief.overview),
        objectives=_normalize_brief_field(payload.structured_brief.objectives),
        scope=_normalize_brief_field(payload.structured_brief.scope),
        deliverables=_normalize_brief_field(payload.structured_brief.deliverables),
        features=_normalize_brief_field(payload.structured_brief.features),
        constraints=_normalize_brief_field(payload.structured_brief.constraints),
        timeline=_normalize_brief_field(payload.structured_brief.timeline),
        responsibilities=_normalize_brief_field(payload.structured_brief.responsibilities),
        definition_of_done=_normalize_brief_field(payload.structured_brief.definition_of_done),
    )

    insufficiency_notice = (payload.insufficiency_notice or "").strip() or None
    if payload.request_quality == "vague" and not insufficiency_notice:
        insufficiency_notice = (
            "This request is vague and lacks concrete scope, deliverables, timeline, "
            "or decision-making details. Confirm the missing items before quoting."
        )

    return AnalyzeResponse(
        original_request=original_request,
        provider=provider,
        model=model,
        request_quality=payload.request_quality,
        insufficiency_notice=insufficiency_notice,
        confirmed_requirements=_sanitize_requirements(
            payload.confirmed_requirements, "conf", original_request, allow_quotes=True
        ),
        confirmed_deliverables=_sanitize_requirements(
            payload.confirmed_deliverables, "cdel", original_request, allow_quotes=True
        ),
        requested_features=_sanitize_requirements(
            payload.requested_features, "feat", original_request, allow_quotes=True
        ),
        deadlines_and_constraints=_sanitize_requirements(
            payload.deadlines_and_constraints, "con", original_request, allow_quotes=True
        ),
        responsibilities_mentioned=_sanitize_requirements(
            payload.responsibilities_mentioned, "resp", original_request, allow_quotes=True
        ),
        technical_requirements=_sanitize_requirements(
            payload.technical_requirements, "tech", original_request, allow_quotes=True
        ),
        unclear_requirements=_sanitize_requirements(
            payload.unclear_requirements, "unc", original_request, allow_quotes=True
        ),
        missing_decisions=_sanitize_requirements(
            payload.missing_decisions, "miss", original_request, allow_quotes=False
        ),
        potential_contradictions=_sanitize_requirements(
            payload.potential_contradictions, "contra", original_request, allow_quotes=True
        ),
        deliverables_checklist=_sanitize_deliverables(payload.deliverables_checklist),
        client_questions=_sanitize_questions(payload.client_questions),
        structured_brief=brief,
    )


def _translate_api_error(exc: Exception) -> AIServiceError:
    """Map Gemini / HTTP exceptions to safe, actionable AIServiceError values."""
    if isinstance(exc, AIServiceError):
        return exc

    if isinstance(exc, genai_errors.APIError):
        code = getattr(exc, "code", None)
        if code == 429:
            return AIRateLimitError(
                "Gemini API rate limit or quota exceeded. Please wait and try again."
            )
        if code in (401, 403):
            return AIProviderError(
                "Gemini API authentication failed. Verify AI_API_KEY and API permissions in backend/.env.",
                status_code=502,
            )
        if code == 404:
            return AIConfigurationError(
                "Configured Gemini model was not found. Verify AI_MODEL in backend/.env."
            )
        if code == 400:
            return AIProviderError(
                "Gemini rejected the request. Verify AI_MODEL and request contents.",
                status_code=502,
            )
        return AIProviderError(
            f"Gemini API returned an error (status {code or 'unknown'}). Please try again."
        )

    if isinstance(exc, (httpx2.TimeoutException, TimeoutError)):
        return AINetworkError(
            "Timed out while waiting for a response from Gemini. Please try again."
        )

    if isinstance(exc, (httpx2.NetworkError, ConnectionError, OSError)):
        return AINetworkError(
            "Could not reach the Gemini API. Check your internet connection and try again."
        )

    return AIProviderError("Unexpected error while analyzing the request with Gemini.")


async def analyze_client_request(request: AnalyzeRequest) -> AnalyzeResponse:
    """Analyze a client project request using Google Gemini structured output."""
    provider, model, api_key, timeout_seconds = _read_config()

    # Handle very short requests honestly without fabricating scope or wasting API quota.
    if _is_too_short_request(request.client_request):
        return _build_too_short_response(request.client_request, provider, model)

    if not api_key:
        raise AIConfigurationError(
            "AI_API_KEY is missing. Add your Gemini API key to backend/.env and restart the server."
        )
    if not provider:
        raise AIConfigurationError(
            "AI_PROVIDER is not set. Set AI_PROVIDER=gemini in backend/.env and restart the server."
        )
    if provider != "gemini":
        raise AIConfigurationError(
            f"Unsupported AI_PROVIDER '{provider}'. Currently supported provider: gemini."
        )
    if not model:
        raise AIConfigurationError(
            "AI_MODEL is not set. Configure a valid Gemini model name in backend/.env and restart the server."
        )

    user_prompt = build_analysis_prompt(
        client_request=request.client_request,
        project_context=request.project_context,
    )

    try:
        client = genai.Client(
            api_key=api_key,
            http_options=genai_types.HttpOptions(timeout=timeout_seconds * 1000),
        )
        response = await client.aio.models.generate_content(
            model=model,
            contents=user_prompt,
            config=genai_types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                response_mime_type="application/json",
                response_schema=GeminiAnalysisPayload,
                temperature=0.1,
            ),
        )
        raw_text = response.text
    except Exception as exc:
        raise _translate_api_error(exc) from exc

    return _build_validated_response(
        raw_text=raw_text,
        original_request=request.client_request,
        provider=provider,
        model=model,
    )
