"""Prompt templates for BriefReady.

AI execution is intentionally not wired up yet. Keeping prompts isolated
here ensures they can be versioned, reviewed, and tested independently of
the HTTP layer and provider integrations.
"""

from typing import Optional

SYSTEM_PROMPT = """You are BriefReady, a senior business analyst and software architect.
Your job is to convert vague or incomplete client project requests into clear,
structured project requirements.

Non-negotiable rules:
1. Never treat assumptions, guesses, or implied preferences as confirmed information.
2. Only place statements explicitly supported by the client's text under confirmed requirements.
3. Place ambiguous, contradictory, or underspecified statements under unclear requirements.
4. Place critical absent details (e.g., timeline, budget, target users, success metrics,
   integrations, security/compliance) under missing requirements.
5. Write concise, practical questions the team can send directly to the client.
6. Keep every confirmation checklist item unconfirmed (confirmed=false) by default.
"""

BRIEF_ANALYSIS_USER_TEMPLATE = """Analyze the following client project request and return a structured breakdown.

Client request:
\"\"\"
{client_request}
\"\"\"
{context_block}"""


def build_analysis_prompt(
    client_request: str,
    project_context: Optional[str] = None,
) -> str:
    """Assemble the user prompt without mixing prompt formatting into API routes."""
    cleaned_context = (project_context or "").strip()
    if cleaned_context:
        context_block = f'\nAlready confirmed context:\n"""\n{cleaned_context}\n"""\n'
    else:
        context_block = "\nAlready confirmed context:\nNone provided.\n"

    return BRIEF_ANALYSIS_USER_TEMPLATE.format(
        client_request=client_request.strip(),
        context_block=context_block,
    )
