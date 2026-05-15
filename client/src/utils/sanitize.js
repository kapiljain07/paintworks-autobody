// Frontend sanitisers. React already escapes any value rendered through
// JSX `{value}`, so the main job here is to:
//   1. Reject control characters that could be used to smuggle CRLFs
//      (e.g. into a future email-header field), zero-width chars, etc.
//   2. Cap length client-side so the UI matches server-side limits.
//   3. Trim whitespace.
//
// We deliberately do NOT use innerHTML / dangerouslySetInnerHTML anywhere in
// the codebase. If you ever need to, run input through DOMPurify first.

const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202F\u2060-\u206F\uFEFF]/g;

export const sanitizeText = (value, maxLen = 500) => {
  if (value === null || value === undefined) return "";
  return String(value).replace(CONTROL_CHARS, "").slice(0, maxLen).trim();
};

// Less aggressive trim variant — keeps internal whitespace but strips control
// characters and length-caps. Use for free-form fields like "message".
export const sanitizeMultiline = (value, maxLen = 1000) => {
  if (value === null || value === undefined) return "";
  // Allow newlines (\n) but strip everything else in the control range.
  return String(value)
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B-\u200F\u2060-\u206F\uFEFF]/g, "")
    .slice(0, maxLen);
};

// Validate that a URL is safe before using it in `href`. Blocks
// `javascript:`, `data:`, `vbscript:` and other XSS-prone schemes.
export const safeHref = (url) => {
  if (typeof url !== "string") return "#";
  const trimmed = url.trim().toLowerCase();
  if (
    trimmed.startsWith("javascript:") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("vbscript:") ||
    trimmed.startsWith("file:")
  ) {
    return "#";
  }
  return url;
};
