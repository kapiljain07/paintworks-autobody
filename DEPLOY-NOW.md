# Deploy NOW — you are logged into GitHub, Render, Netlify

Your code is **committed locally** in:
`C:\Users\kjain\Documents\paintworks-autobody`

I cannot click inside your browser accounts from here — follow these steps **in order** (~15 minutes).

---

## STEP 1 — Put code on GitHub (5 min)

### A. Create empty repo on GitHub

1. Open https://github.com/new  
2. **Repository name:** `paintworks-autobody`  
3. **Private** or Public (your choice)  
4. **Do NOT** add README, .gitignore, or license (repo must be empty)  
5. Click **Create repository**

### B. Push from your PC

Open **PowerShell** and run (replace `YOUR_GITHUB_USERNAME`):

```powershell
cd C:\Users\kjain\Documents\paintworks-autobody
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/paintworks-autobody.git
git push -u origin main
```

- If asked to sign in, use **GitHub** in the browser window or a **Personal Access Token** as password.  
- If `remote origin already exists`, run: `git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/paintworks-autobody.git` then `git push -u origin main`

✅ Refresh GitHub — you should see all project files.

---

## STEP 2 — Deploy API on Render (5 min)

1. https://dashboard.render.com → **New +** → **Web Service**  
2. **Connect** your GitHub account if prompted → select repo **`paintworks-autobody`**  
3. Fill in:

| Field | Value |
|--------|--------|
| Name | `paintworks-autobody-api` |
| Region | **Singapore** |
| Branch | `main` |
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | **Free** |

4. **Environment** → Add variables:

| Key | Value |
|-----|--------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | *(leave empty)* |
| `CLIENT_URL` | `https://PLACEHOLDER.netlify.app` *(fix in Step 4)* |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_SECURE` | `false` |
| `SMTP_USER` | `info.pwautobody@gmail.com` |
| `SMTP_PASS` | *your Gmail App Password* |
| `MAIL_FROM` | `Paintworks Autobody <info.pwautobody@gmail.com>` |
| `MAIL_TO` | `info.pwautobody@gmail.com` |

5. **Advanced** → Health Check Path: `/api/health`  
6. **Create Web Service** → wait until **Live**  
7. Copy URL, e.g. `https://paintworks-autobody-api.onrender.com`  
8. Test: open `https://paintworks-autobody-api.onrender.com/api/health` in browser — should show JSON `"status":"ok"`

---

## STEP 3 — Deploy site on Netlify (5 min)

1. https://app.netlify.com → **Add new site** → **Import an existing project**  
2. **GitHub** → authorize → choose **`paintworks-autobody`**  
3. Netlify reads **`netlify.toml`** automatically. Confirm:

| Setting | Value |
|---------|--------|
| Base directory | `client` |
| Build command | `npm run build` |
| Publish directory | `client/dist` |

4. **Environment variables** → **Add variable**:

| Key | Value |
|-----|--------|
| `VITE_API_URL` | `https://paintworks-autobody-api.onrender.com/api` |

*(Use YOUR Render URL from Step 2 — must end with `/api`)*

5. **Deploy site** → wait for **Published**  
6. Copy site URL, e.g. `https://something-random.netlify.app`  
7. Optional: **Domain management** → change site name to `paintworks-demo` → URL becomes `https://paintworks-demo.netlify.app`

---

## STEP 4 — Connect frontend ↔ API (2 min)

1. **Render** → your service → **Environment**  
2. Edit **`CLIENT_URL`** → set to your **exact Netlify URL** (no trailing slash):

   ```
   https://paintworks-demo.netlify.app
   ```

   (use your real Netlify URL)

3. **Save Changes** (Render redeploys)  
4. **Netlify** → **Deploys** → **Trigger deploy** → **Deploy site** (rebuild once)

---

## STEP 5 — Show your client

Open your **Netlify URL** on phone + laptop.

- Home, Services, Contact, Book — all should work  
- First booking after API sleep may take **30–60 seconds** (Render free tier)  
- Share **only the Netlify link** with your client

---

## Troubleshooting

| Issue | Fix |
|--------|-----|
| `git push` rejected | Repo not empty on GitHub — create a **new empty** repo or use `git pull` first |
| Booking fails | Check `VITE_API_URL` on Netlify includes `/api` |
| CORS error | `CLIENT_URL` on Render must match Netlify URL exactly |
| No email | Set `SMTP_PASS` on Render (Gmail App Password) |

---

## Already done on your PC

- Git repo initialized in `paintworks-autobody` (not your whole user folder)  
- Initial commit: `Paintworks Autobody — ready for Netlify + Render deploy`  
- `netlify.toml` + `render.yaml` + `DEPLOY-FREE.md` included  

You only need **Steps 1–4** in the browser.
