# Paintworks Autobody Shop — Melbourne

Production-ready, high-converting full-stack website for **Paintworks Autobody Shop** with workshops in **Moorabbin** and **Truganina**, Melbourne.

- 🎯 Local SEO optimized (Google, schema.org, sitemap, robots.txt)
- 🚗 Online booking system with email notifications
- 📲 Click-to-call, WhatsApp, floating CTAs
- 🎨 Premium automotive UI — Black / Dark Grey / Red accent
- ⚡ Mobile-first, sub-2s load, framer-motion animations

---

## Tech Stack

| Layer | Tech |
| --- | --- |
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, React Router, React Helmet Async, React Hot Toast |
| Backend | Node.js, Express, Helmet, CORS, Express-Validator, Express-Rate-Limit |
| Database | MongoDB (Mongoose) — **optional**, see "Booking modes" below |
| Email | Nodemailer (any SMTP — Gmail, SendGrid, Mailgun, Hostinger Email) |
| Hosting | Hostinger (production), Netlify (preview) |

## Booking modes

The API supports two modes — flip between them by toggling `MONGODB_URI`:

| Mode | When `MONGODB_URI` is… | Behaviour |
| --- | --- | --- |
| **Email-only** (default) | unset / blank | Booking goes straight to your inbox. No DB needed. |
| **Database-backed** | a Mongo connection string | Booking saved to MongoDB *and* emailed. Enables admin queries. |

Email-only is the recommended starting point for a small local business — your Gmail inbox becomes the booking log, no DB to maintain. You can switch to database-backed later without changing any frontend code.

---

## Project Structure

```
paintworks-autobody/
├── client/                # React + Vite frontend
│   ├── public/            # robots.txt, sitemap.xml, favicon
│   └── src/
│       ├── components/    # Navbar, Hero, BookingForm, etc.
│       ├── pages/         # Home, Services, Book, About, Contact, Marketing
│       └── utils/         # constants, api, seo
├── server/                # Express + MongoDB backend
│   ├── config/            # db connection
│   ├── controllers/       # appointment logic
│   ├── middleware/        # error handler
│   ├── models/            # Appointment schema
│   ├── routes/            # /api/appointments
│   └── utils/             # mailer
└── package.json           # root scripts (install:all, dev, build)
```

---

## Quick Start

```bash
# 1. Clone or unzip the project, then from the root:
npm run install:all

# 2. Configure environment variables
cp server/.env.example server/.env
cp client/.env.example client/.env
# (edit server/.env with your MongoDB URI + SMTP credentials)

# 3. Start dev servers (both client + server in parallel)
npm run dev
```

- Frontend: http://localhost:5178
- Backend:  `http://localhost:<PORT>` (see `PORT` in `server/.env`; default `5000`. The Vite `server.proxy` in `client/vite.config.js` must target the same port.)
- Health:   `http://localhost:<PORT>/api/health`

The Vite dev server proxies `/api` to your Express `PORT`, so the browser stays on one origin during development.

---

## Environment Variables

### `server/.env`

```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5178

MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/paintworks_autobody

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=youremail@gmail.com
SMTP_PASS=your_app_password
MAIL_FROM="Paintworks Autobody <noreply@paintworks.com.au>"
MAIL_TO=bookings@paintworks.com.au
```

> **Note:** If `MONGODB_URI` is not set, the server still boots but the booking endpoint will return a friendly 503. If SMTP is not set, bookings are saved but no emails are sent.

### `client/.env`

```
VITE_API_URL=                # leave blank for dev (proxy)
                              # production: https://api.paintworksautobody.com.au/api
```

---

## API Endpoints

| Method | Path | Body | Description |
| --- | --- | --- | --- |
| `GET`  | `/api/health` | — | Health check |
| `POST` | `/api/appointments` | `{ name, email, phone, service, location, vehicle?, preferredDate, message? }` | Create new appointment + send email |
| `GET`  | `/api/appointments` | — | List recent appointments (admin) |

---

## SEO Checklist (Implemented)

- ✅ Local Business JSON-LD schema in `index.html` (AutoBodyShop, both locations, hours, ratings)
- ✅ Per-page meta + Open Graph + Twitter cards via `react-helmet-async`
- ✅ `sitemap.xml` and `robots.txt` in `client/public/`
- ✅ Canonical URLs on every page
- ✅ Semantic H1/H2 hierarchy
- ✅ Image alt tags throughout
- ✅ Preconnect to Google Fonts and Unsplash
- ✅ Mobile-first responsive design
- ✅ Targeted keywords: *Auto Body Shop Melbourne · Car Repair Moorabbin · Panel Beater Truganina*

After deployment, also:

1. Verify the site in Google Search Console — submit `sitemap.xml`.
2. Claim and complete both Google Business Profiles (Moorabbin + Truganina).
3. Add your real Google Maps embed URLs in `client/src/utils/constants.js`.
4. Replace the hero image with your own workshop photo for unique imagery.

---

## 🚀 Hostinger Deployment

### Option A — Static Frontend on Hostinger + API on a Node host

Hostinger's standard shared/cloud hosting serves static files perfectly for the React frontend. The Express API needs Node.js — use **Hostinger VPS** or any Node host (Render, Railway, Fly.io).

#### 1. Build the frontend

```bash
cd client
npm install
npm run build
```

This produces `client/dist/`.

#### 2. Upload `dist/` to Hostinger

- Open **hPanel → File Manager → public_html**
- Delete any default `index.html`
- Upload **all contents of `client/dist/`** into `public_html/`
- Make sure `robots.txt` and `sitemap.xml` are at the root

#### 3. SPA routing fallback (.htaccess)

Create `public_html/.htaccess` so React Router works on direct page loads:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
</IfModule>

# Force HTTPS
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

#### 4. Connect your domain

- hPanel → **Domains** → connect `paintworksautobody.com.au`
- Wait for DNS propagation
- Enable free **SSL** in hPanel (one click)

#### 5. Deploy the API (Hostinger VPS)

```bash
# SSH into your VPS
ssh root@your-vps-ip

# Install Node.js (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Clone your project
git clone <your-repo-url> /var/www/paintworks
cd /var/www/paintworks/server
npm install --production

# Set up .env
cp .env.example .env
nano .env   # fill in MONGODB_URI, SMTP, etc.

# Run with PM2 (auto-restart)
sudo npm install -g pm2
pm2 start index.js --name paintworks-api
pm2 save
pm2 startup
```

Then expose the API with **Nginx** as a reverse proxy at `https://api.paintworksautobody.com.au`, and set `VITE_API_URL=https://api.paintworksautobody.com.au/api` before running `npm run build`.

### Option B — Netlify Preview (frontend only)

```bash
cd client
npm run build
# drag-and-drop client/dist/ into https://app.netlify.com/drop
```

`client/public/_redirects` is already configured for SPA routing.

---

## Customisation Checklist Before Going Live

- [ ] Update phone, email, addresses in `client/src/utils/constants.js`
- [ ] Replace the Google Maps `mapEmbed` URLs with your real listings
- [ ] Update social handles (Instagram / Facebook / TikTok)
- [ ] Replace hero & workshop Unsplash images with your own photos (keep `alt` tags)
- [ ] Update `MONGODB_URI` and SMTP credentials in `server/.env`
- [ ] Update domain in `client/index.html` (canonical, OG, JSON-LD)
- [ ] Update `client/public/sitemap.xml` URLs
- [ ] Submit sitemap to Google Search Console
- [ ] Claim Google Business Profile for both locations

---

## Scripts Reference

| Command | What it does |
| --- | --- |
| `npm run install:all` | Installs root, client, and server deps |
| `npm run dev` | Runs client (port in `client/vite.config.js`, default **5178**) + server (`PORT` in `server/.env`) together |
| `npm run dev:client` | Frontend only |
| `npm run dev:server` | Backend only |
| `npm run build` | Builds production frontend → `client/dist/` |
| `npm run start` | Starts the production API server |

---

## Security

Production security review and OWASP Top-10 mapping live in
[`SECURITY.md`](./SECURITY.md). Highlights:

- Strict CSP, HSTS, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy
- All form input HTML-escaped before email rendering (no HTML/SMTP injection)
- `express-mongo-sanitize` blocks NoSQL operator injection
- Tight CORS allowlist (no `*` fallback in prod)
- Rate-limited POST `/appointments` (8 / 15 min per IP)
- Honeypot + timing-based bot defence on the booking form
- `npm audit` clean (run weekly)
- `console.*` and source maps stripped from production bundles

Pre-launch checklist (auth, DMARC, log aggregation, etc.) is in
[`SECURITY.md`](./SECURITY.md#residual-risks--todos-before-launch).

## License

© Paintworks Autobody Shop. All rights reserved.
