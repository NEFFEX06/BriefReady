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
