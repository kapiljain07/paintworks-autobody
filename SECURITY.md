# Security Review & Hardening — Paintworks Autobody

This document captures the production security posture of the project, the
issues that were fixed, the residual risks, and the deployment-time tasks the
operator must complete. Mapped to **OWASP Top 10 (2021)**.

---

## TL;DR — What's Already Done

| Area | Status |
| --- | --- |
| Dependency vulnerabilities | ✅ `npm audit` clean (nodemailer bumped to v7) |
| XSS (rendered output) | ✅ React escapes by default; no `dangerouslySetInnerHTML`; CSP enforced |
| HTML injection in emails | ✅ All user input HTML-escaped before insertion |
| SMTP header injection | ✅ CR/LF stripped from any value used in `subject` / `to` |
| NoSQL injection | ✅ `express-mongo-sanitize` strips `$` and `.` from inputs |
| CSRF / cross-origin abuse | ✅ Strict CORS allowlist, no `*` fallback in prod |
| Rate limiting | ✅ Tight 8/15min on POST `/appointments`, 200/15min general |
| Bot signups | ✅ Hidden honeypot field + min-fill-time check |
| HTTPS | ✅ Configs force HTTPS + HSTS preload |
| Clickjacking | ✅ `frame-ancestors 'none'` + `X-Frame-Options: DENY` |
| MIME sniffing | ✅ `X-Content-Type-Options: nosniff` |
| Secrets exposure | ✅ Only `VITE_*` shipped to browser; `.env*` git-ignored |
| Information disclosure | ✅ Server hides 5xx details and stack traces in prod |
| Source maps in prod | ✅ Disabled |
| Console logs in prod bundle | ✅ Stripped by esbuild (`drop: ["console", "debugger"]`) |
| Admin endpoint exposure | ✅ `GET /api/appointments` 403s in prod unless `ENABLE_ADMIN=true` |

---

## Issues Found & Fixed

### 1. HTML injection in outbound emails (HIGH)

**Risk.** The original `mailer.js` interpolated raw form values (`name`,
`vehicle`, `message`, etc.) directly into an HTML email body. A malicious
submitter could include `<script>` or `<img onerror>` tags that would render
in your inbox / customer's inbox, leading to phishing or session theft if the
mail client supports HTML.

**Fix.** All user values pass through `escapeHtml()` before interpolation,
and any value used in headers (`subject`, `to`) goes through `stripCrlf()` to
prevent SMTP-header smuggling (CVE-class issue).

**Code.**

```diff
- <td>${appt.name}</td>
+ <td>${escapeHtml(appt.name)}</td>
```

### 2. Vulnerable `nodemailer` (HIGH)

`npm audit` flagged 4 high-severity advisories in `nodemailer <= 8.0.4`,
including SMTP command injection. Bumped to `^7.0.0` (current latest);
`npm audit` now reports 0 vulnerabilities.

### 3. Permissive CORS fallback (MEDIUM)

The original `cors({ origin: process.env.CLIENT_URL?.split(",") || "*" })`
fell back to `*`, which (combined with `credentials: true`) is invalid and
some browsers will accept anyway. **Fix:** explicit allowlist; rejects in
prod if `CLIENT_URL` is unset.

### 4. NoSQL injection vector (MEDIUM)

Mongoose's schema casting blocks most attacks, but operators like
`{ "email": { "$ne": null } }` could still be used to bypass authn-style
checks on future endpoints. Added `express-mongo-sanitize` middleware.

### 5. Booking endpoint over-permissive rate limit (MEDIUM)

Original limit: 30 POST/15min. Reduced to **8 POST/15min** per IP for
`/api/appointments` — enough for legitimate retries, not enough for spam
floods. General limiter (200/15min) covers the rest.

### 6. Information disclosure in error responses (MEDIUM)

The default error handler returned `err.message` for all errors, leaking
implementation details. Now: 4xx errors return their (validated) messages,
5xx errors return a generic "Internal server error" in production.

### 7. Admin endpoint open by default (MEDIUM)

`GET /api/appointments` returned all bookings to anyone. Now disabled by
default; opt-in via `ENABLE_ADMIN=true` and **must** be put behind real
auth (JWT, OAuth, IP allowlist) before enabling.

### 8. Console logs / source maps shipped to browser (LOW)

Production bundle now strips `console.*` and `debugger` via esbuild and
disables `sourcemap`. Prevents leaking PII (e.g. submitted form data) and
makes reverse-engineering harder.

### 9. Bot-spam vector (LOW)

Booking form is publicly callable. Two passive bot defences added:

- **Honeypot:** hidden `website` field; submissions where it's filled are
  silently accepted (so the bot believes it succeeded) but never persisted.
- **Timing check:** server rejects if the form was submitted < 1.5 s or
  > 10 min after render.

For higher-volume sites, replace/augment with **Cloudflare Turnstile** or
**hCaptcha** (Google reCAPTCHA v3 also works but tracks users heavily).

### 10. Whitelisted Mongo writes

Original `Appointment.create(req.body)` would persist any extra fields the
client sent (e.g. `status: "completed"`). Now we explicitly construct the
payload with only the public fields.

---

## OWASP Top 10 — How This Project Maps

| OWASP risk | Status here |
| --- | --- |
| A01 Broken Access Control | Admin endpoint locked behind env flag — must wire auth before enabling |
| A02 Cryptographic Failures | HTTPS-only; HSTS preload ready; secrets only in server `.env` |
| A03 Injection | Mongoose schema + `express-mongo-sanitize` + parameter validation; HTML-escaping in emails |
| A04 Insecure Design | Honeypot + timing + rate limit + tight CORS in defence layers |
| A05 Security Misconfiguration | Helmet defaults + custom CSP; `X-Powered-By` removed; directory listing disabled; dotfiles blocked |
| A06 Vulnerable Components | `npm audit` clean; document monthly review cadence |
| A07 Identification & Auth | **N/A today** — no user auth. Admin endpoint must be guarded before launch |
| A08 Software & Data Integrity | Vite produces hashed assets; CSP `script-src 'self'` blocks injected scripts |
| A09 Logging & Monitoring | Morgan in `combined` for prod; redact stack traces; ship to a log aggregator before launch |
| A10 SSRF | No outbound user-controlled URLs from the server |

---

## Residual Risks / TODOs Before Launch

1. **Wire real authentication for `GET /api/appointments`** before setting
   `ENABLE_ADMIN=true`. Recommended: JWT issued by a `/api/auth/login`
   endpoint, **httpOnly + Secure + SameSite=Strict** cookie, server-side
   session store. Never store JWTs in `localStorage`.
2. **Move SMTP off Gmail** for production — use SendGrid / Mailgun /
   Postmark with **DMARC + SPF + DKIM** configured on your domain.
3. **Configure DMARC** on `paintworksautobody.com.au` to prevent
   spoofing of your "from" address.
4. **MongoDB Atlas hardening:** create a dedicated DB user with
   `readWrite` on `paintworks_autobody` only — not `dbAdmin` /
   `atlasAdmin`. Restrict IP allowlist to your API server's IP.
5. **Add Cloudflare** in front (free tier is fine) for DDoS
   protection, bot management, and edge caching.
6. **Subscribe to GitHub Dependabot** alerts on the repo.
7. **Subresource Integrity (SRI)** on Google Fonts: not currently used
   because Google rotates font URLs; rely on CSP `font-src` whitelist
   instead.
8. **Captcha for the booking form** if spam ever becomes a real issue
   (Cloudflare Turnstile is privacy-friendly and free).
9. **Backup strategy** for MongoDB — Atlas continuous backups + a
   weekly snapshot to a separate region.
10. **GDPR / Australian Privacy Act:** add a privacy policy page,
    cookie consent banner if you add any analytics, and a "delete my
    data" workflow.

---

## Authentication — Why It Doesn't Live in the Frontend

If you ever add user accounts, **never** roll auth in the frontend:

- **`localStorage` is XSS-readable.** Any script that ever runs on your
  page can exfiltrate any token stored there.
- **The frontend can't validate trust.** Any check (`if (user.isAdmin)`)
  is bypassable — the user owns the browser.
- **Refresh tokens leak forever.** Without short-lived access tokens
  + httpOnly refresh cookies, a stolen token = persistent compromise.

Recommended pattern:

```
Client       →   POST /auth/login (email + password)
Server       →   Set-Cookie: auth=<JWT>; HttpOnly; Secure; SameSite=Strict
Client       →   subsequent requests (cookie sent automatically)
Server       →   verify JWT signature + expiry on each call
```

For social login, use **OAuth 2.0 + PKCE** with a battle-tested library
(Auth0, Clerk, Supabase Auth, Lucia, NextAuth).

---

## Local Verification

```bash
# 1. Audit deps
cd server && npm audit
cd ../client && npm audit

# 2. Verify production build is sourcemap-free and console-stripped
cd client && npm run build
# Open dist/assets/index-*.js — should not contain `console.log` strings.

# 3. Test the booking form against a malicious payload
curl -X POST http://localhost:5000/api/appointments \
  -H 'Content-Type: application/json' \
  -d '{"name":"<script>alert(1)</script>","email":"a@b.co","phone":"0400000000","service":"Express Repair","location":"Moorabbin","preferredDate":"2099-01-01T10:00:00Z"}'
# → 400 "Name contains invalid characters"

# 4. Test honeypot
curl -X POST http://localhost:5000/api/appointments \
  -H 'Content-Type: application/json' \
  -d '{"name":"Bot","email":"a@b.co","phone":"0400000000","service":"Express Repair","location":"Moorabbin","preferredDate":"2099-01-01T10:00:00Z","website":"http://spam.com"}'
# → 400 "Spam detected"
```

---

## Maintenance Cadence

| Frequency | Task |
| --- | --- |
| Weekly | `npm audit` on both `client/` and `server/` |
| Monthly | `npm outdated` — review and update minor versions |
| Quarterly | Full dependency review + security advisories check |
| Per deploy | Verify CSP via `securityheaders.com` and `observatory.mozilla.org` |
| Per deploy | Lighthouse audit ≥ 95 on Best Practices |

---

© Paintworks Autobody Shop. Reviewed: 2026-04-28.
