"""Pydantic data models for the BriefReady API.

Defines the health-check response contract and the core domain schemas
that will be used once AI brief generation is implemented in a later phase.
"""

from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Response schema for the backend health-check endpoint."""

    status: Literal["ok"] = "ok"
    service: str = "BriefReady API"
    version: str = "0.1.0"
    environment: str = "development"
    ai_provider: Optional[str] = None
    ai_configured: bool = False
    timestamp: datetime


class RequirementItem(BaseModel):
    """A single extracted requirement entry from a client request."""

    summary: str = Field(
        ...,
        description="Concise statement describing the requirement or open item.",
    )
    source_excerpt: Optional[str] = Field(
        default=None,
        description="Direct quote from the client request supporting this item, if any.",
    )
    notes: Optional[str] = Field(
        default=None,
        description="Clarification on why the item is confirmed, unclear, or missing.",
    )


class ChecklistItem(BaseModel):
    """A confirmation item that the client must review and verify."""

    id: str = Field(..., description="Short unique identifier for the checklist item.")
    category: Literal["confirmed", "unclear", "missing"] = Field(
        ...,
        description="Classification category for tracking client confirmation.",
    )
    item: str = Field(..., description="Actionable item requiring client sign-off.")
    confirmed: bool = Field(
        default=False,
        description="Defaults to False so assumptions are never marked confirmed.",
    )


class StructuredProjectBrief(BaseModel):
    """Structured project brief assembled strictly from verified inputs."""

    title: str = Field(..., description="Working title for the project.")
    overview: str = Field(..., description="High-level summary based on confirmed facts.")
    goals: list[str] = Field(default_factory=list)
    deliverables: list[str] = Field(default_factory=list)
    constraints: list[str] = Field(default_factory=list)
    timeline: Optional[str] = Field(
        default=None,
        description="Explicitly stated timeline, or None if not confirmed.",
    )
    budget: Optional[str] = Field(
        default=None,
        description="Explicitly stated budget, or None if not confirmed.",
    )


class AnalyzeRequest(BaseModel):
    """Input schema reserved for the upcoming client request analysis endpoint."""

    client_request: str = Field(
        ...,
        min_length=10,
        max_length=20000,
        description="Raw email, chat message, or notes from the client.",
    )
    project_context: Optional[str] = Field(
        default=None,
        max_length=5000,
        description="Optional background context already confirmed with the client.",
    )


class AnalyzeResponse(BaseModel):
    """Output schema reserved for structured BriefReady analysis results."""

    confirmed_requirements: list[RequirementItem] = Field(default_factory=list)
    unclear_requirements: list[RequirementItem] = Field(default_factory=list)
    missing_requirements: list[RequirementItem] = Field(default_factory=list)
    client_questions: list[str] = Field(default_factory=list)
    structured_brief: StructuredProjectBrief
    confirmation_checklist: list[ChecklistItem] = Field(default_factory=list)
