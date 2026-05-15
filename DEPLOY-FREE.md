# Free demo deploy — Netlify (frontend) + Render (API)

Use this to show the client a **live URL** before moving to Hostinger.

| Part | Host | Free URL example |
|------|------|------------------|
| Website (React) | **Netlify** | `https://paintworks-demo.netlify.app` |
| Booking API (Node) | **Render** | `https://paintworks-autobody-api.onrender.com` |

**Project folder:** `C:\Users\kjain\Documents\paintworks-autobody`

---

## Before you start

1. **GitHub account** (free) — Netlify and Render deploy from Git.
2. Push this project to a **private or public** GitHub repo.
3. **Gmail App Password** (optional for demo) — booking form works without email, but you won’t receive notifications until SMTP is set on Render.

---

## Part 1 — Push code to GitHub

Open PowerShell:

```powershell
cd C:\Users\kjain\Documents\paintworks-autobody
git init
git add .
git commit -m "Paintworks Autobody — initial deploy"
```

Create a new repo on https://github.com/new (e.g. `paintworks-autobody`), then:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/paintworks-autobody.git
git branch -M main
git push -u origin main
```

> `server/.env` is git-ignored — secrets stay on your PC. You’ll enter them in Render’s dashboard.

---

## Part 2 — Deploy API on Render (do this FIRST)

1. Go to **https://render.com** → Sign up (GitHub login is easiest).
2. **Dashboard → New + → Web Service**.
3. Connect your GitHub repo `paintworks-autobody`.
4. Settings:

   | Field | Value |
   |-------|--------|
   | **Name** | `paintworks-autobody-api` (or any name) |
   | **Region** | **Singapore** (closest to Australia on free tier) |
   | **Branch** | `main` |
   | **Root Directory** | `server` |
   | **Runtime** | Node |
   | **Build Command** | `npm install` |
   | **Start Command** | `npm start` |
   | **Instance Type** | **Free** |

5. **Environment variables** (Environment → Add):

   | Key | Value |
   |-----|--------|
   | `NODE_ENV` | `production` |
   | `MONGODB_URI` | *(leave empty — email-only mode)* |
   | `CLIENT_URL` | `https://YOUR-NETLIFY-SITE.netlify.app` *(update after Part 3 — use exact URL, no trailing slash)* |
   | `SMTP_HOST` | `smtp.gmail.com` |
   | `SMTP_PORT` | `587` |
   | `SMTP_SECURE` | `false` |
   | `SMTP_USER` | `info.pwautobody@gmail.com` |
   | `SMTP_PASS` | *your 16-char Gmail App Password* |
   | `MAIL_FROM` | `Paintworks Autobody <info.pwautobody@gmail.com>` |
   | `MAIL_TO` | `info.pwautobody@gmail.com` |

   For the first deploy you can set `CLIENT_URL` to a placeholder and fix it after Netlify is live.

6. **Advanced → Health Check Path:** `/api/health`
7. Click **Create Web Service** — wait until status is **Live**.
8. Copy your API URL, e.g. `https://paintworks-autobody-api.onrender.com`
9. Test in browser: `https://YOUR-SERVICE.onrender.com/api/health`  
   Should return: `{"success":true,"status":"ok",...}`

**Free tier note:** API **sleeps after ~15 min** with no traffic. First request after sleep may take **30–60 seconds** (cold start). Fine for client demos.

**Alternative:** Dashboard → **New + → Blueprint** → select repo → Render reads `render.yaml` at repo root.

---

## Part 3 — Deploy frontend on Netlify

1. Go to **https://netlify.com** → Sign up (GitHub).
2. **Add new site → Import an existing project → GitHub** → select `paintworks-autobody`.
3. Netlify should auto-read **`netlify.toml`** at repo root:

   | Setting | Value |
   |---------|--------|
   | Base directory | `client` |
   | Build command | `npm run build` |
   | Publish directory | `client/dist` |

4. **Site configuration → Environment variables → Add:**

   | Key | Value |
   |-----|--------|
   | `VITE_API_URL` | `https://YOUR-SERVICE.onrender.com/api` |

   ⚠️ Include `/api` at the end. No trailing slash after `api`.

5. **Deploy site** — wait for **Published**.
6. Copy your site URL, e.g. `https://random-name-123.netlify.app`
7. Optional: **Domain management → Options → Edit site name** → e.g. `paintworks-demo` → `https://paintworks-demo.netlify.app`

---

## Part 4 — Connect frontend ↔ backend (CORS)

1. **Render** → your web service → **Environment**.
2. Set **`CLIENT_URL`** to your **exact** Netlify URL:
   ```
   https://paintworks-demo.netlify.app
   ```
   If you use a custom Netlify name, use that URL only. For multiple origins (www later):
   ```
   https://paintworks-demo.netlify.app,https://www.yourdomain.com.au
   ```
3. **Save** — Render redeploys automatically.

4. **Netlify** → **Deploys → Trigger deploy → Deploy site** (rebuild if you changed `VITE_API_URL`).

---

## Part 5 — Test the live demo

1. Open your Netlify URL on **phone and desktop**.
2. Click through: Home, Services, Contact, **Book**.
3. Submit a test booking (wait up to 60s if API was sleeping).
4. Check **info.pwautobody@gmail.com** for the admin email (if SMTP is set).

| Check | Expected |
|-------|----------|
| Pages load | ✅ All routes work (no 404 on refresh) |
| WhatsApp / Call buttons | ✅ Open phone / WhatsApp |
| Booking form | ✅ Success message after submit |
| API health | ✅ `/api/health` returns JSON on Render URL |

---

## What to tell your client

> “The site is live on a staging URL for review. When you approve, we’ll move it to your domain and business hosting on Hostinger.”

Share the **Netlify URL** only — they don’t need to see Render.

---

## Moving to Hostinger later

1. **Frontend:** `npm run build` in `client/` → upload `dist/` to Hostinger `public_html`.
2. **API:** Keep Render **or** move to Hostinger VPS / same server with Nginx.
3. Update:
   - Netlify/Hostinger: `VITE_API_URL` → your production API URL.
   - Render/server: `CLIENT_URL` → `https://yourdomain.com.au,https://www.yourdomain.com.au`
4. Update `index.html` canonical, `sitemap.xml`, Google Business Profile with real domain.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Booking says “Something went wrong” | Check `VITE_API_URL` on Netlify; redeploy. Open browser DevTools → Network → see if `/appointments` is blocked. |
| CORS error in console | `CLIENT_URL` on Render must **exactly** match Netlify URL (https, no trailing slash). |
| Request timed out | Render free tier cold start — wait 60s, retry. |
| No email received | Set `SMTP_PASS` on Render (Gmail App Password, not normal password). |
| 404 on `/services` refresh | Netlify redirects — `netlify.toml` should be at repo root; redeploy. |

---

## Quick reference — env vars

**Render (server):**
```
NODE_ENV=production
CLIENT_URL=https://YOUR-SITE.netlify.app
MONGODB_URI=
SMTP_USER=info.pwautobody@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
```

**Netlify (client build):**
```
VITE_API_URL=https://YOUR-SERVICE.onrender.com/api
```

---

© Paintworks Autobody — demo deploy guide
