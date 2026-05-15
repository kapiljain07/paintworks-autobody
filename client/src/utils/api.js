// Central API client with request timeout, defensive parsing and a
// safe fallback message — never display raw server errors to the user
// (could leak internal info or smuggle markup if rendered unsafely later).

const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
const REQUEST_TIMEOUT_MS = 12_000;

const SAFE_GENERIC_ERROR = "Something went wrong. Please try again or call us.";

const request = async (path, options = {}) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      // Same-origin only by default. If the API lives on a different
      // origin in production, set `credentials: "include"` and ensure
      // the server's CORS allows that origin explicitly.
      credentials: "same-origin",
      ...options,
    });
  } catch (err) {
    clearTimeout(timer);
    if (err.name === "AbortError") {
      const e = new Error("Request timed out. Please try again.");
      e.status = 0;
      throw e;
    }
    const e = new Error(SAFE_GENERIC_ERROR);
    e.status = 0;
    throw e;
  }
  clearTimeout(timer);

  let data;
  try {
    data = await res.json();
  } catch {
    data = { success: false, message: SAFE_GENERIC_ERROR };
  }

  if (!res.ok) {
    // Surface 4xx messages (validation / rate limit) — those are short and
    // safe — but suppress 5xx server messages which may contain internals.
    const isClientError = res.status >= 400 && res.status < 500;
    const message = isClientError && typeof data?.message === "string"
      ? data.message.slice(0, 240)
      : SAFE_GENERIC_ERROR;
    const err = new Error(message);
    err.fields = data?.fields;
    err.status = res.status;
    throw err;
  }
  return data;
};

export const createAppointment = (payload) =>
  request("/appointments", {
    method: "POST",
    body: JSON.stringify(payload),
  });
