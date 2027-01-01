"""Pydantic data models for the BriefReady API."""

from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, Field, field_validator


class HealthResponse(BaseModel):
    """Response schema for the backend health-check endpoint."""

    status: Literal["ok"] = "ok"
    service: str = "BriefReady API"
    version: str = "0.3.0"
    environment: str = "development"
    ai_provider: Optional[str] = None
    ai_model: Optional[str] = None
    ai_timeout_seconds: int = 45
    ai_configured: bool = False
    timestamp: datetime


class RequirementItem(BaseModel):
    """A single extracted requirement, constraint, ambiguity, contradiction, or gap."""

    id: str = Field(
        default="",
        description="Short identifier assigned by the backend if omitted.",
    )
    summary: str = Field(
        ...,
        description="Concise statement describing the extracted item or open question.",
    )
    source_excerpt: Optional[str] = Field(
        default=None,
        description="Exact verbatim quote from the original client request, if present.",
    )
    notes: Optional[str] = Field(
        default=None,
        description="Brief explanation of context, ambiguity, or why this needs clarification.",
    )


class ChecklistItem(BaseModel):
    """A deliverable or confirmation item requiring client sign-off."""

    id: str = Field(..., description="Short unique identifier for the checklist item.")
    category: str = Field(
        default="General",
        description="Logical category for the deliverable (e.g., Core Pages, Features).",
    )
    item: str = Field(..., description="Actionable deliverable requiring confirmation.")
    confirmed: bool = Field(
        default=False,
        description="Always defaults to False so assumptions are never marked confirmed.",
    )
    notes: Optional[str] = Field(
        default=None,
        description="Clarification on what still needs to be confirmed with the client.",
    )


class ClarificationQuestion(BaseModel):
    """A targeted follow-up question for the client."""

    id: str = Field(default="", description="Short unique identifier for the question.")
    category: str = Field(
        default="General",
        description="Short grouping label (e.g., Scope, Timeline & Budget, Payments).",
    )
    question: str = Field(
        ...,
        description="Clear, practical question to ask the client before starting work.",
    )


class StructuredProjectBrief(BaseModel):
    """Structured project brief with all missing fields explicitly marked 'Not specified'."""

    overview: str = Field(default="Not specified")
    objectives: str = Field(default="Not specified")
    scope: str = Field(default="Not specified")
    deliverables: str = Field(default="Not specified")
    features: str = Field(default="Not specified")
    constraints: str = Field(default="Not specified")
    timeline: str = Field(default="Not specified")
    responsibilities: str = Field(default="Not specified")
    definition_of_done: str = Field(default="Not specified")


class GeminiAnalysisPayload(BaseModel):
    """Schema requested directly from Gemini structured JSON output."""

    request_quality: Literal["sufficient", "vague"] = Field(
        default="vague",
        description=(
            "'vague' if the request lacks concrete scope, deliverables, or key details; "
            "'sufficient' if core project intent and main deliverables are reasonably clear."
        ),
    )
    insufficiency_notice: Optional[str] = Field(
        default=None,
        description=(
            "If request_quality is 'vague', clearly explain what critical information "
            "is insufficient. Otherwise null."
        ),
    )
    confirmed_requirements: list[RequirementItem] = Field(default_factory=list)
    confirmed_deliverables: list[RequirementItem] = Field(default_factory=list)
    requested_features: list[RequirementItem] = Field(default_factory=list)
    deadlines_and_constraints: list[RequirementItem] = Field(default_factory=list)
    responsibilities_mentioned: list[RequirementItem] = Field(default_factory=list)
    technical_requirements: list[RequirementItem] = Field(default_factory=list)
    unclear_requirements: list[RequirementItem] = Field(default_factory=list)
    missing_decisions: list[RequirementItem] = Field(default_factory=list)
    potential_contradictions: list[RequirementItem] = Field(default_factory=list)
    deliverables_checklist: list[ChecklistItem] = Field(default_factory=list)
    client_questions: list[ClarificationQuestion] = Field(default_factory=list)
    structured_brief: StructuredProjectBrief


class AnalyzeRequest(BaseModel):
    """Input schema for POST /analyze."""

    client_request: str = Field(
        ...,
        min_length=1,
        max_length=50000,
        description="Raw email, chat message, or notes from the client.",
    )
    project_context: Optional[str] = Field(
        default=None,
        max_length=10000,
        description="Optional background context already confirmed with the client.",
    )

    @field_validator("client_request")
    @classmethod
    def validate_non_whitespace(cls, value: str) -> str:
        trimmed = value.strip()
        if not trimmed:
            raise ValueError("Client project request cannot be empty.")
        return trimmed


class AnalyzeResponse(BaseModel):
    """Output schema returned by POST /analyze.

    Preserves all existing Phase 3 fields while exposing detailed extracted
    categories for features, deadlines, responsibilities, technical requirements,
    contradictions, and request quality assessment.
    """

    original_request: str
    provider: str
    model: str
    request_quality: Literal["sufficient", "vague", "too_short"] = "sufficient"
    insufficiency_notice: Optional[str] = None
    confirmed_requirements: list[RequirementItem] = Field(default_factory=list)
    confirmed_deliverables: list[RequirementItem] = Field(default_factory=list)
    requested_features: list[RequirementItem] = Field(default_factory=list)
    deadlines_and_constraints: list[RequirementItem] = Field(default_factory=list)
    responsibilities_mentioned: list[RequirementItem] = Field(default_factory=list)
    technical_requirements: list[RequirementItem] = Field(default_factory=list)
    unclear_requirements: list[RequirementItem] = Field(default_factory=list)
    missing_decisions: list[RequirementItem] = Field(default_factory=list)
    potential_contradictions: list[RequirementItem] = Field(default_factory=list)
    deliverables_checklist: list[ChecklistItem] = Field(default_factory=list)
    client_questions: list[ClarificationQuestion] = Field(default_factory=list)
    structured_brief: StructuredProjectBrief
