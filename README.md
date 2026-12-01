# QuantAI - Services Website (Vite + React)

White, glass-accented agency site with a three-level service catalogue:
**Services → 8 categories → 45 service pages**, each with Basic / Standard / Premium packages,
prices (USD and PKR), delivery times, revisions, add-ons, requirements and FAQs.
Also includes the **AI chatbot (Groq + Cohere fallback)**, a working contact form and the admin dashboard.

| URL | Page |
|---|---|
| `/services` | All categories with key offerings and starting prices |
| `/services/<category>` | Category landing page, e.g. `/services/websites` |
| `/services/<category>/<service>` | Service page with packages, e.g. `/services/websites/wordpress-websites` |
| `/contact?service=..&sub=..&package=..` | Contact form, pre-filled from a package button |

## 1. Run it locally
```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
# open .env and paste your keys:
#   GROQ_API_KEY=...
#   COHERE_API_KEY=...
npm run dev
```
Open http://localhost:5173  (Vite) - the API runs on http://localhost:8787 and is proxied automatically.

Check the keys are loaded: http://localhost:8787/api/health  ->  `{"ok":true,"groq":true,"cohere":true}`

## 2. Make it yours
| What | File |
|---|---|
| Brand name, emails, WhatsApp, location | `src/config.js` |
| Currencies shown (USD, PKR or both) and the USD→PKR rate | `PRICING` in `src/config.js` |
| Categories, stats, home-page packages | `src/data.js` |
| Service pages: prices, packages, add-ons, FAQs | `src/data/catalog/<category>.js` (format in `SCHEMA.md` there) |
| About page story | `src/pages/About.jsx` |
| Chatbot personality & knowledge | `SYSTEM_PROMPT` in `server/llm.js` |
| Colors and fonts | CSS variables at the top of `src/index.css` |
| Page titles / descriptions | set per page with `useSeo` (`src/lib/seo.js`); defaults in `index.html` |

### Prices and currency
Prices are stored in USD. PKR is converted with `PRICING.usdToPkr`, or set a fixed local price on any
package or add-on with `pkr: 95000`. To show one currency only, set `currencies: ["USD"]` or `["PKR"]`;
the switch disappears.

### Images
Each category, each service page and the About page has its own image slot.
```bash
# add the key to .env first, as OPENAI_API_KEY=... or openai=...
# (the project's .env is read, then the .env in the folder above it). Default model: gpt-image-2
npm run images -- --dry     # list the 54 images and their prompts, no API calls
npm run images              # generate the missing ones as WebP into public/images/
npm run images -- --only=websites --force   # regenerate one group
npm run images -- --sync    # you added images by hand: rebuild the list from disk
```
Generated files are listed in `src/data/image-manifest.json`. Until an image exists, the page shows the
original category photo, so there are never broken images. Prompts live in each service's `imagePrompt`
and at the top of `scripts/generate-images.mjs`.

## 3. How the chatbot works
Browser -> `POST /api/chat` -> your server -> **Groq** (primary) -> if it fails -> **Cohere** (fallback).
Keys live only in `.env` on the server, never in the React code. Never commit `.env`.
Models can be changed with `GROQ_MODEL` / `COHERE_MODEL` in `.env`. Defaults: Groq `llama-3.3-70b-versatile`, Cohere `command-a-03-2025` (the live Cohere chat model).

## 4. Production build
```bash
npm run build
npm start        # serves dist/ + the API from one Node process (PORT in .env)
```
Deploy to Render / Railway / any VPS: build command `npm install && npm run build`, start command `npm start`,
and add `GROQ_API_KEY` + `COHERE_API_KEY` in the host's environment variables.

### Vercel
Import the repo; Vercel uses `api/chat.js` and `api/contact.js` as serverless functions and `vercel.json`
for SPA routing. Add the two keys under Project Settings -> Environment Variables.

## 5. Contact form
Messages are saved to Turso (when configured) or to `server/messages.jsonl` (Node host) or Vercel function logs. To receive them by email,
forward the `entry` object to Resend, Formspree or EmailJS inside `server/index.js` / `api/contact.js`.

## 6. Admin dashboard (/admin)
The dashboard shows contact messages and chatbot questions, with search, read/unread, delete and stats. It is not in the main nav; a small "Admin" link sits in the footer bottom.
1. Create a free database at turso.tech and copy its URL and auth token.
2. Set these environment variables (locally in `.env`, on Vercel under Project Settings -> Environment Variables, all environments):
   `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_PASSWORD` (pick a strong password).
   Optional: `ADMIN_SESSION_SECRET` (separate secret for signing session tokens; if empty, `ADMIN_PASSWORD` is used).
3. Redeploy (Vercel) or restart `npm run dev` (local), then open `/admin` and sign in with the admin password.
Sessions last 7 days. Without `ADMIN_PASSWORD` the login page shows setup steps; without Turso the dashboard shows a "database not connected" note. The contact form keeps working either way.

## Project structure
```
server/   Express API + Groq/Cohere logic
api/      Vercel serverless versions of the same endpoints
scripts/  generate-images.mjs (OpenAI image generation, run locally)
src/data/catalog/  45 service pages, one file per category
src/lib/         catalog (hierarchy), currency, seo helpers
src/components/  Navbar (mega menu + mobile drawer), Footer, Pricing, Cards, HeroConsole, Faq, Chatbot, ...
src/pages/       Home, Services, CategoryPage, ServicePage, About, Contact, AdminPage, NotFound
api/admin/       Admin login, messages, queries and stats endpoints (Turso + HMAC sessions)
api/_lib/        Turso client and session-token helpers
```
