// Minimal HTML escaping for injecting user-supplied values into HTML email
// bodies, log lines, etc. Prevents HTML/JS injection via crafted form input.

const HTML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;",
  "`": "&#x60;",
  "=": "&#x3D;",
};

export const escapeHtml = (input) => {
  if (input === null || input === undefined) return "";
  return String(input).replace(/[&<>"'`=/]/g, (ch) => HTML_ESCAPES[ch]);
};

// Strip CR/LF — used for any value that ends up in an email header to prevent
// header-injection / SMTP smuggling.
export const stripCrlf = (input) => String(input ?? "").replace(/[\r\n]+/g, " ").trim();
