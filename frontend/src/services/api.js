const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/+$/, "");

/**
 * Fetch the backend health-check payload.
 * Returns { ok: true, data } when reachable or { ok: false, error } otherwise.
 */
export async function checkBackendHealth(signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `Health check failed with status ${response.status}`,
      };
    }

    const data = await response.json();
    return { ok: true, data };
  } catch (error) {
    if (error.name === "AbortError") {
      return { ok: false, aborted: true };
    }
    return {
      ok: false,
      error: "Backend API is currently offline",
    };
  }
}

/**
 * Map a validated POST /analyze response payload into the dashboard state shape.
 */
export function mapAnalysisResponseToDashboard(payload) {
  const brief = payload.structured_brief || {};
  return {
    isDemo: false,
    provider: payload.provider || "gemini",
    model: payload.model || "",
    sourceRequest: payload.original_request || "",
    confirmedRequirements: (payload.confirmed_requirements || []).map(
      (item, index) => ({
        id: item.id || `conf-${index + 1}`,
        summary: item.summary,
        quote: item.source_excerpt || null,
        note: item.notes || null,
      })
    ),
    unclearRequirements: (payload.unclear_requirements || []).map(
      (item, index) => ({
        id: item.id || `unc-${index + 1}`,
        summary: item.summary,
        quote: item.source_excerpt || null,
        note: item.notes || null,
      })
    ),
    missingDecisions: (payload.missing_decisions || []).map((item, index) => ({
      id: item.id || `miss-${index + 1}`,
      summary: item.summary,
      quote: null,
      note: item.notes || null,
    })),
    deliverables: (payload.deliverables_checklist || []).map((item, index) => ({
      id: item.id || `del-${index + 1}`,
      title: item.item,
      category: item.category || "General",
      confirmed: Boolean(item.confirmed),
      note: item.notes || null,
    })),
    clarificationQuestions: (payload.client_questions || []).map(
      (item, index) => ({
        id: item.id || `q-${index + 1}`,
        category: item.category || "General",
        question: item.question,
      })
    ),
    brief: {
      overview: brief.overview || "Not specified",
      objectives: brief.objectives || "Not specified",
      scope: brief.scope || "Not specified",
      deliverables: brief.deliverables || "Not specified",
      features: brief.features || "Not specified",
      constraints: brief.constraints || "Not specified",
      timeline: brief.timeline || "Not specified",
      responsibilities: brief.responsibilities || "Not specified",
      definitionOfDone: brief.definition_of_done || "Not specified",
    },
  };
}

/**
 * Call POST /analyze on the FastAPI backend to run real Gemini analysis.
 * Never returns fabricated demo data on failure.
 */
export async function analyzeProjectRequest(clientRequest, signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ client_request: clientRequest }),
      signal,
    });

    let body = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    if (!response.ok) {
      let detail = `Analysis failed with status ${response.status}.`;
      if (body && typeof body.detail === "string") {
        detail = body.detail;
      } else if (body && Array.isArray(body.detail) && body.detail[0]?.msg) {
        detail = body.detail[0].msg;
      }
      return { ok: false, status: response.status, error: detail };
    }

    return {
      ok: true,
      data: mapAnalysisResponseToDashboard(body),
    };
  } catch (error) {
    if (error.name === "AbortError") {
      return { ok: false, aborted: true };
    }
    return {
      ok: false,
      status: 0,
      error:
        "Could not reach the BriefReady backend API. Ensure FastAPI is running on http://127.0.0.1:8000 and try again.",
    };
  }
}

export { API_BASE_URL };
