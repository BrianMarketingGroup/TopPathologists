# TopOrthodontists.com

Pre-launch directory / lead-capture marketing site for the **orthodontics** vertical. It sells per-city listings to orthodontic practices, collects applications (including card details) into a Google Sheet, and emails a notification. The public directory itself has not launched yet — the site advertises a **launch in August 2026** and sells "pre-launch" listings.

## What this is

- A Next.js (App Router) marketing site with one real piece of functionality: a multi-step **Apply** form that captures a practice's details + payment info and writes them to Google Sheets + sends an email.
- Revenue model: practices pay a **one-time annual fee per city** for a Basic Listing, with an optional **Featured Listing** upgrade (only **1 Featured per city**, enforced via a "Top-Spots" inventory tab in the Sheet).
- There is **no database, no real payment processor, and no authentication**. Card data is captured as plain form fields and written to the Sheet (the actual charge happens out-of-band; the statement descriptor shown to applicants is "Digital Service Brands").
- This repo is one of several near-identical "Top<Vertical>.com" sites cloned from a shared template. Because of that, **several files still contain leftover identifiers from sibling sites** (vacation rentals, entrepreneurs, staffing). See **Gotchas** — these are real and some are latent bugs.

## Tech stack

From `package.json`:

- **Next.js** `^15.1.0` — App Router (`app/` directory).
- **React** `^19.0.0` / **react-dom** `^19.0.0`.
- **TypeScript** `^5.7.0`.
- **Tailwind CSS** `^4.0.0` (v4, configured via `@tailwindcss/postcss` in `postcss.config.mjs`; theme tokens live in `app/globals.css`, **not** a `tailwind.config.js`).
- **react-hook-form** `^7.54.0` + **@hookform/resolvers** `^3.9.0` + **zod** `^3.24.0` — form state & validation.
- **googleapis** `^144.0.0` — Google Sheets writes/reads.
- **@sendgrid/mail** `^8.1.0` — lead/contact notification emails.
- **framer-motion** `^12.38.0` — used by `components/FadeIn.tsx` and similar.
- **lucide-react** `^0.468.0` — icons.
- **clsx** `^2.1.1`.

Other key facts:
- **Output mode:** `output: "standalone"` (`next.config.ts`) — produces `.next/standalone/server.js`, which the Docker runner stage launches with `node server.js`.
- **`outputFileTracingRoot`** is pinned to this project dir (an unrelated lockfile lives in a parent dir during local dev; harmless in Docker).
- **Remote images:** only `images.unsplash.com` is allowlisted for `next/image`.
- **Package manager:** **pnpm** — `packageManager: "pnpm@10.33.2"`, lockfile `pnpm-lock.yaml`. Do **not** use npm/yarn.
- **Node:** `.nvmrc` pins **Node 20** for local dev; the Docker image builds and runs on **node:22-alpine**.

## Repo structure

```
.
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout: <Header/> <main> <Footer/>, SEO metadata from siteConfig
│   ├── template.tsx              # Wraps children in .animate-page-in (NB: class is undefined in CSS — see Gotchas)
│   ├── globals.css               # Tailwind v4 @theme tokens + keyframes + utilities (the whole "theme")
│   ├── page.tsx                  # Home page (hero, benefits, directory preview, how-it-works, specialties, pricing, awards, FAQ, CTA)
│   ├── about/page.tsx            # About
│   ├── how-it-works/page.tsx     # How It Works
│   ├── contact/page.tsx          # Contact (renders <ContactForm/>) — NB: still has vacation-rental copy
│   ├── apply/page.tsx            # Apply landing (sidebar + <ApplyForm/>)
│   ├── apply/thanks/page.tsx     # Post-submit thank-you page (router pushes here on success)
│   ├── privacy/page.tsx          # Privacy policy
│   ├── terms/page.tsx            # Terms of service
│   ├── icon.svg / apple-icon.svg # Favicons (Next.js metadata icons)
│   └── api/
│       ├── apply/route.ts        # POST: validate (apply|contact) → Sheets + email
│       └── cities/availability/route.ts  # GET: is a city's Featured spot already taken?
├── components/                   # ~30 presentational + form components (see below)
│   ├── ApplyForm.tsx             # THE multi-step application form (4 steps)
│   ├── CityCombobox.tsx          # Type-to-search city picker (per state)
│   ├── PricingEstimate.tsx       # Live quote summary inside the form
│   ├── ContactForm.tsx           # Contact-page form
│   ├── Header.tsx / Footer.tsx   # Site chrome, driven by siteConfig.nav / siteConfig.footer
│   ├── Button.tsx, Container.tsx, FadeIn.tsx, Logo.tsx, Wordmark.tsx, ...
│   └── DirectoryPreview, Hero, Faq, FinalCta, AwardsDinner, AnnouncementBanner, etc.
├── content/                      # Static data the pages/forms read
│   ├── states.ts                 # US_STATES: [{abbr, name}, ...] (all 50, full names)
│   ├── usCities.ts               # getCitiesForState(abbr) → string[] (LARGE ~70k-token file)
│   ├── cities.ts, specialties.ts, faq.ts
│   └── previewBusinesses.ts, previewProperties.ts  # demo rows for the directory preview
├── lib/
│   ├── schema.ts                 # zod applySchema + contactSchema + SPECIALTIES
│   ├── pricing.ts                # PRICING constants + calculateQuote + formatCurrency
│   ├── sheets.ts                 # appendLead / appendContact + ensureTab + Top-Spots inventory
│   ├── email.ts                  # SendGrid sendLeadEmail / sendContactEmail
│   ├── google.ts                 # getGoogleAuth() from base64 service-account JSON
│   └── availabilityCache.ts      # 60s in-memory cache for the Top-Spots read
├── public/                       # robots.txt, award.png
├── site.config.ts                # SINGLE source of identity/nav/contact/copy
├── next.config.ts                # standalone output, image allowlist
├── Dockerfile                    # 3-stage pnpm build → node:22-alpine standalone runner
├── .gcloud-env.yaml              # Non-secret Cloud Run env vars (LEADS_SHEET_ID, NEXT_PUBLIC_SITE_URL)
├── .env.example                  # Local env template
├── .claude/launch.json           # Local dev launch config (pnpm dev on port 3205)
├── .nvmrc                        # 20
├── postcss.config.mjs            # Tailwind v4 postcss plugin
└── tsconfig.json
```

## Configuration (site.config.ts)

`site.config.ts` exports a single frozen `siteConfig` object (`as const`). It is the one place to change identity, contact info, nav, and most marketing copy. Current values:

| Field | Value |
|---|---|
| `name` | `"TopOrthodontists.com"` |
| `shortName` | `"Top Orthodontists"` |
| `legalEntity` | `"TopOrthodontists.com"` |
| `domain` | `"toporthodontists.com"` |
| `url` | `"https://toporthodontists.com"` |
| `launchYear` | `2026` |
| `wordmark` | `{ top: "TOP", bottom: "ORTHODONTISTS", tld: ".com" }` |
| `title` | `"TopOrthodontists.com — Get Your Practice Listed"` |
| `description` | National-directory blurb (used in `<title>`/meta). |
| `ogDescription` | OpenGraph description. |
| `phone` | `"(866) 317-5489"` |
| `phoneHref` | `"tel:+18663175489"` |
| `salesEmail` | `"info@toporthodontists.com"` |
| `gaMeasurementId` | `"G-XXXXXXXXXX"` — **placeholder**, no real GA wired up. |
| `notifications.fromEmail` | `"listings@toporthodontists.com"` |
| `notifications.fromName` | `"Top Orthodontists"` |
| `notifications.replyTo` | `"sbansal@brianmarketinggroup.com"` |
| `notifications.testEmail` | `"sbansal@brianmarketinggroup.com"` |
| `notifications.recipients` | `["sbansal@brianmarketinggroup.com"]` |
| `trafficCookie` | `"to_source"` (traffic-source attribution cookie) |
| `directory.*` | Copy/labels for the on-page directory preview (browse city "Austin, TX", "Featured Listing", "1 per city", launch "August 2026", etc.). |
| `nav` | About, How It Works, **Pricing** (`/#pricing`), Contact. |
| `footer.company` / `footer.forPractices` | Footer link groups. |

**Email recipient routing** (`lib/email.ts`): if the submitter's email equals `notifications.testEmail`, the notification is sent only to that test address; otherwise it goes to `notifications.recipients`. Both lead and contact emails set `replyTo` to `notifications.replyTo`.

## Theming

This is a polished **"futuristic dental" light / navy** theme. There is no Tailwind config file — all design tokens live in `app/globals.css` under Tailwind v4's `@theme` block, which auto-generates utility classes (`bg-navy`, `text-teal`, `border-pearl-dark`, etc.).

**Color tokens (`@theme`):**

| Token | Hex / value | Notes |
|---|---|---|
| `--color-navy` | `#1a3e6f` | primary brand |
| `--color-navy-light` | `#2563a8` | |
| `--color-navy-dark` | `#0d2444` | dark hero/section backgrounds |
| `--color-gold` | `#f59e0b` | accent (Featured upgrade, CTAs) — the "brighter gold" |
| `--color-gold-light` | `#fbbf24` | |
| `--color-gold-dark` | `#d97706` | |
| `--color-teal` | `#0891b2` | secondary accent / links / focus rings |
| `--color-teal-light` | `#22d3ee` | |
| `--color-pearl` | `#f0f5ff` | page background (`--color-background`) |
| `--color-pearl-dark` | `#dce8f8` | borders (`--color-border`) |
| `--color-foreground` | `#111827` | body text |
| `--color-muted` | `#6b7280` | secondary text |
| `--font-display` | `"Georgia", "Times New Roman", serif` | serif display |
| `--font-sans` | `"Inter", system-ui, ...` | **Inter is referenced but never actually loaded** (no `next/font` or `<link>`), so it falls back to system-ui. |

**Semantic-token convention:** components reference colors only through these semantic names (`navy` / `teal` / `gold` / `pearl`), never raw hex. When reskinning for a different brand, edit the `@theme` hex values and everything follows. **Do not** hard-code new hex in components.

**Base layer:** `box-sizing` reset, smooth scroll, body uses `--font-sans` + pearl background, headings `font-weight:700`, `:focus-visible` outline is gold.

**Keyframes defined:** `glow-pulse`, `float`, `shimmer`, `spin-slow`, `gradient-shift`.

**Utility classes defined (`@layer utilities`):**
- `.animate-glow-pulse`, `.animate-float`, `.animate-spin-slow`, `.animate-gradient` (animation helpers).
- `.text-gradient-teal` — animated teal text-gradient (shimmer).
- `.glass` (dark translucent) and `.glass-light` (light translucent) — frosted/backdrop-blur panels.
- `.dot-grid` — subtle teal radial dot background.
- `.glow-teal`, `.glow-gold`, `.border-glow-teal` — box-shadow glow effects.

> Note: the task brief mentions some utility names that are **not** literally present (e.g. there is no standalone `.shimmer`/`.float`/`.glow` class). The names above are the actual ones in `globals.css`. Also, `app/template.tsx` applies `.animate-page-in`, which is **not defined** anywhere — see Gotchas.

## Pages & routes

All under `app/` (App Router). Every page is statically rendered except the two API routes.

| Route | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Home: hero, trust strip, "why list" benefits, `DirectoryPreview`, 3-step how-it-works, specialties, **`#pricing`** section ($289 basic / $689 featured / $345 additional), `AwardsDinner`, `Faq`, `AnnouncementBanner`, `FinalCta`. |
| `/about` | `app/about/page.tsx` | About. |
| `/how-it-works` | `app/how-it-works/page.tsx` | How it works. |
| `/contact` | `app/contact/page.tsx` | Contact info + `ContactForm`. |
| `/apply` | `app/apply/page.tsx` | Sidebar (what's included / pricing / help) + `ApplyForm`. |
| `/apply/thanks` | `app/apply/thanks/page.tsx` | Success page; `ApplyForm` redirects here after a 200. |
| `/privacy` | `app/privacy/page.tsx` | Privacy policy. |
| `/terms` | `app/terms/page.tsx` | Terms of service. |
| `POST /api/apply` | `app/api/apply/route.ts` | Accepts `{type:"apply"}` or `{type:"contact"}`; validates, writes Sheet, fires email. |
| `GET /api/cities/availability` | `app/api/cities/availability/route.ts` | `?city=&state=` → `{ featuredTaken: boolean }`. |

`Header`/`Footer` (in the root layout) render nav from `siteConfig`. `Header` is a client component with a mobile menu and a "Get Listed" CTA → `/apply`.

## Apply flow

`components/ApplyForm.tsx` is a **client component** built on `react-hook-form` + `zodResolver(applySchema)`, `mode: "onTouched"`. It is a **4-step wizard**; only the final step submits.

### Steps & per-step validation

`STEPS = ["Practice", "Cities & Specialties", "Contact", "Billing"]`. The fields validated when leaving each step are defined in `STEP_FIELDS`:

```
1: practiceName, practiceType, practiceCity, practiceState, ownerPhone, ownerEmail
2: locations, specialties
3: contactFirstName, contactLastName, email, contactPhone
4: cardNumber, cardExpiry, cardCvv, cardName, billingAddress, billingCity, billingState, billingZip, consentToTerms
```

- **`goNext()`** calls `trigger(STEP_FIELDS[step])`; only advances if that subset is valid.
- **Validation-flash fix:** after advancing, it calls `clearErrors(STEP_FIELDS[next])`. Combined with `mode: "onTouched"`, this prevents the next step's required fields (notably the **billing** step) from rendering as already-errored the instant you arrive. Errors only appear once a field is touched. (This is the "don't flash billing errors before the user has typed" behavior.)
- An `onKeyDown` handler on the `<form>` **swallows Enter** on steps 1–3 (except inside a `<textarea>`) so Enter can't submit the form prematurely.

### Step 1 — Practice details
Practice name, practice type (`select`: Private / Group / Multi-Location / Hospital-Academic / Other), city (free text) + state (`select`, full state names from `content/states.ts`), website (optional), practice phone (masked), practice email, years in practice (`select`, optional), board-certified (checkbox).

### Step 2 — Cities, specialties & info
- **Cities** (`useFieldArray` on `locations`): each row is a **state `select` + a `CityCombobox`**. Changing the state clears that row's city. "Add another city" / trash-to-remove (can't remove the last). Within a row, cities already chosen in *other* rows of the same state are passed as `excludeCities` and hidden from the combobox (duplicate-city prevention within a single submission).
- **Featured Listing upgrade** (opt-in): rendered only when at least one valid location exists. Each valid city shows a **checkbox-style toggle button**. Toggling adds/removes its key from `featuredLocations` (key format `"City|ST"` via `pricing.locationKey`). "Only 1 Featured per city" is the rule. Cities whose Featured spot is already globally claimed render as a disabled, struck-through "Featured taken" row (see availability below) and cannot be selected.
- **Specialties** (required, ≥1): toggle buttons over `SPECIALTIES` from `lib/schema.ts`.
- Optional practice **description** + **insurance accepted**.
- A live **`PricingEstimate`** at the bottom.

### Step 3 — Contact person
First/last name, title (optional), email, phone (masked), notes (optional). Plus a `PricingEstimate`.

### Step 4 — Billing
Card number / expiry / CVV / name on card, billing street/city/state(`select`)/ZIP, a final `PricingEstimate`, and a required **`consentToTerms`** checkbox (terms + privacy + marketing/SMS consent). Footer notes the statement descriptor "Digital Service Brands".

### Input masks (live, on `onChange`)
- **Phone** (`formatPhone`): strips non-digits, caps at 10, formats `(123) 456-7890`. Applied to `ownerPhone` and `contactPhone`.
- **Card number** (`formatCC`): digits only, max 16, grouped in 4s.
- **Expiry** (`formatExpiry`): `MM/YY`.

### Featured availability (duplicate-city prevention, global)
- `takenCities` state holds keys (`"City|ST"`) whose Featured spot is already claimed across **all** submissions.
- A debounced-ish effect keyed on the serialized valid locations calls `checkAvailability(city, state)` → `GET /api/cities/availability` for each valid location and updates `takenCities`. **Fails open** (a failed check never blocks the form).
- An effect prunes `featuredLocations` down to keys that are still valid *and* not in `takenCities`.
- On submit, `featuredLocations` is filtered again against `takenCities` so a city can never be **charged** for a Featured spot that's already taken.

### CityCombobox (`components/CityCombobox.tsx`)
- Props: `state`, `value`, `onChange`, optional `error`, `placeholder`, `excludeCities`.
- Disabled until a state is chosen ("Select a state first"). Cities come from `getCitiesForState(state)` in `content/usCities.ts`.
- Type-to-search: filters by `startsWith` (case-insensitive), capped at 50 results; Enter selects the first match; Escape/outside-click reverts to the last confirmed value; an "X" clears.
- **Styling caveat:** this component uses `border-cream` / `border-cream-dark` / `bg-cream` Tailwind classes, but **`cream` is not a defined theme token** (only `pearl`/`pearl-dark` exist). Those classes render as no-ops → the combobox borders fall back to browser defaults. See Gotchas.

### Submit
`onSubmit` POSTs the (Featured-filtered) payload to `/api/apply` with header `x-landing-page: window.location.pathname`. On success → `router.push("/apply/thanks")`. On any failure → `alert("Something went wrong. Please call us at (866) 317-5489.")`.

### PricingEstimate (`components/PricingEstimate.tsx`)
Pure/derived: filters to valid locations, calls `calculateQuote`, and renders the itemized line items + total ("12-month term", "Pay once"). Renders nothing when there are no valid locations.

## Pricing model

From `lib/pricing.ts`:

```ts
PRICING = {
  cityListing: 289,             // Basic Listing, per city
  cityFeatured: 689,            // Featured upgrade — first city
  cityFeaturedAdditional: 345,  // Featured upgrade — each additional city (50% off)
}
```

`calculateQuote({ locations, featuredLocations })`:
- Returns `{ lineItems: [], total: 0 }` when there are no locations.
- Always adds **Basic Listing** = `locations.length × $289` (label pluralizes "city/cities").
- If any Featured selected: adds **Featured — first city** = `$689`; if more than one Featured, adds **Featured — N additional (50% off)** = `(featuredCount − 1) × $345`.
- `total` = sum of line items.

`formatCurrency` → USD, no decimals (e.g. `$289`). Pricing is presented as a **one-time annual fee (12-month term)**; the pre-launch promo (shown in the form/thanks copy) covers the balance of 2026 plus all of 2027.

## Backend & data flow

### `POST /api/apply` (`app/api/apply/route.ts`)
1. Parse JSON (400 on bad JSON).
2. Read `referer` header and `x-landing-page` header → `meta`.
3. If `body.type === "contact"`: validate with `contactSchema` (422 on failure) → `await appendContact(...)` → fire `sendContactEmail(...)` (non-blocking, errors only logged) → `{ ok: true }`.
4. Otherwise: validate with `applySchema` (422 on failure) → `await appendLead(...)` → fire `sendLeadEmail(...)` (non-blocking) → if any `featuredLocations`, `clearAvailabilityCache()` → `{ ok: true }`.

The Sheet write is **awaited**; the email is **fire-and-forget** (failure never breaks the request).

### `lib/sheets.ts`
- `getSheets()` builds the Sheets client from `getGoogleAuth([...spreadsheets])` + `process.env.LEADS_SHEET_ID`. Returns `null` if either is missing → callers **no-op and log** (so missing creds silently skip writes; **leads are lost without error**).
- **`ensureTab(name, headers)`** — finds the tab by title; if absent, creates it (`addSheet`) and writes the header row. So tabs **auto-create on first submission**.
- **`insertRowAt2`** — inserts a blank row at index 2 and writes values there, i.e. **newest rows on top** (under the header).
- **`appendLead(data, meta)`** writes to the **`Applications`** tab. Columns A–AE (see the comment block at the top of `sheets.ts`): Timestamp, Traffic Source, Landing Page, Practice Name, Practice Type, Practice City, Practice State, Website, Owner Phone, Owner Email, Years in Practice, Board Certified, Cities, Featured Cities, Specialties, Insurance, Contact First, Contact Last, Contact Email, Contact Phone, Title, Notes, **Quote Total**, **Pricing Breakdown**, **Card Number, Card Expiry, Name on Card, Billing Address, Billing City, Billing State, Billing ZIP**. The quote is recomputed server-side from the submitted locations.
- **Top-Spots inventory:** if the lead has `featuredLocations`, `appendLead` also `ensureTab("Top-Spots", [...])` and **appends one row per Featured city**: `State | City | "active" | Practice Name | Timestamp`. This is the source of truth for "which Featured spots are taken." (Wrapped in try/catch — failure here is logged, not fatal.)
- **`appendContact(data, meta)`** writes to the **`Contact`** tab: Timestamp, Traffic Source, Landing Page, First Name, Last Name, Email, Phone, Message.

### `lib/email.ts` (SendGrid, non-fatal)
- `isConfigured()` = `SENDGRID_API_KEY` present. If absent, both senders **log and return** (email is optional).
- `sendLeadEmail` — plaintext summary (source, practice, specialties, cities, Featured, insurance, description, contact, **itemized quote**, notes). Subject: `New Application: <practice> — <city>, <state>`.
- `sendContactEmail` — plaintext contact summary. Subject: `Contact Inquiry: <first> <last>`.
- Recipients via `recipients(submitterEmail)` (test-email routing described above); `from` = `notifications.fromEmail`/`fromName`; `replyTo` = `notifications.replyTo`.

### `GET /api/cities/availability` (`app/api/cities/availability/route.ts`) + `lib/availabilityCache.ts`
- Reads the **`Top-Spots`** tab range `A2:C` (state, city, status). A row counts as **taken** when `status === "active"` (case-insensitive).
- Results cached in-process for **60s** (`availabilityCache.ts`, `CACHE_TTL_MS = 60_000`). The cache is **cleared** whenever a new lead with Featured cities is recorded (`clearAvailabilityCache()` in the apply route).
- `?city=&state=` → `{ featuredTaken: boolean }`. Missing params or **any error → `{ featuredTaken: false }`** (fail-open, so the form is never blocked by Sheet problems).

> Cache caveat: it's per server instance and process-memory only. On Cloud Run with multiple instances, a Featured spot taken on instance A can stay visible as "available" on instance B for up to 60s. The submit-time re-filter and the unique Top-Spots rows are the real guards.

## Google Sheets integration

- **Target sheet:** `LEADS_SHEET_ID`. Current value in `.gcloud-env.yaml`: **`1YFLzRd0lfFIBIlc16aFODFGgRC_wAM1QJNF8-67PvAE`**.
- **Auth:** `lib/google.ts` → `getGoogleAuth(scopes)` reads `GOOGLE_SERVICE_ACCOUNT_JSON`, **base64-decodes** it to the service-account JSON, and returns a `google.auth.GoogleAuth`. Returns `null` if the env var is absent (so local dev without creds just no-ops).
- Writes use scope `.../auth/spreadsheets`; the availability read uses `.../auth/spreadsheets.readonly`.
- **CRITICAL:** the target Google Sheet **must be shared as Editor with the service account's email** (the `client_email` inside the decoded JSON). If it isn't, every write throws inside `appendLead`/`appendContact` — and because the apply route awaits the write, that surfaces as a failed submission; meanwhile a missing/invalid credential makes `getSheets()` return `null` and **leads are silently dropped**. Always verify sharing after rotating the SA or pointing at a new Sheet.
- **Tabs auto-create** (`Applications`, `Contact`, `Top-Spots`) on first relevant submission — you don't need to pre-make them. To "reset" Featured inventory, clear/flip the `status` column in `Top-Spots`.

## Environment variables & secrets

Template: `.env.example`. Cloud Run non-secret vars: `.gcloud-env.yaml`. Secrets are injected via Secret Manager (`gcloud run ... --set-secrets`), **not** committed.

| Var | Where | Purpose |
|---|---|---|
| `LEADS_SHEET_ID` | `.gcloud-env.yaml` (and `.env` locally) | Target Google Sheet ID. Currently `1YFLzRd0lfFIBIlc16aFODFGgRC_wAM1QJNF8-67PvAE`. |
| `NEXT_PUBLIC_SITE_URL` | `.gcloud-env.yaml` / `.env.example` | Public base URL. **Currently wrong** — `.gcloud-env.yaml` says `https://topentrepreneurs.com` and `.env.example` says `https://topstaffingagencies.com` (leftover from sibling sites). Should be `https://toporthodontists.com`. |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | **Secret Manager** (base64) | Service-account JSON, base64-encoded. Generate with `base64 -i sa.json | tr -d '\n'`. |
| `SENDGRID_API_KEY` | **Secret Manager** | SendGrid key. Optional — absence just disables emails. |

Locally, copy `.env.example` → `.env.local` (or `.env`) and fill in `GOOGLE_SERVICE_ACCOUNT_JSON`, `LEADS_SHEET_ID`, `SENDGRID_API_KEY`. `.env*` is git-ignored and docker-ignored.

> Re-deploying with `--image` (see Deployment) **preserves the existing env vars and secrets** already set on the service — you do not need to re-pass them every time.

## Local development

Requires **Node 20** (`nvm use`) and **pnpm**.

```bash
pnpm install            # install deps (uses pnpm-lock.yaml)
pnpm dev                # next dev (default port 3000)
```

To match the project's configured dev port **3205** (from `.claude/launch.json`):

```bash
pnpm dev -- -p 3205     # → http://localhost:3205
```

Other scripts (`package.json`):

```bash
pnpm build              # next build (standalone output)
pnpm start              # next start (serve the build)
pnpm lint               # next lint (eslint)
```

Without `GOOGLE_SERVICE_ACCOUNT_JSON`/`LEADS_SHEET_ID`, form submissions still return `{ ok: true }` but **no row is written** (the Sheets layer no-ops and logs to the console). Without `SENDGRID_API_KEY`, no email is sent. This is intended so the site runs locally with zero credentials.

## Deployment

Cloud Run service **`toporthodontists`** in GCP project **`bigswing`**, region **`us-central1`**. Image path: `us-central1-docker.pkg.dev/bigswing/cloud-run-source-deploy/toporthodontists:latest`.

The container is built from the multi-stage `Dockerfile` (pnpm `--frozen-lockfile` install → `pnpm build` → `node:22-alpine` runner that runs `.next/standalone/server.js`). It listens on **`PORT=8080`** (`ENV PORT=8080`, `EXPOSE 8080`).

**Full pipeline (run from repo root, with Colima/Docker running):**

```bash
# 1. Build for linux/amd64 (REQUIRED on Apple Silicon)
docker build --platform linux/amd64 -t toporthodontists:latest .

# 2. Tag for Artifact Registry
docker tag toporthodontists:latest \
  us-central1-docker.pkg.dev/bigswing/cloud-run-source-deploy/toporthodontists:latest

# 3. Push
docker push us-central1-docker.pkg.dev/bigswing/cloud-run-source-deploy/toporthodontists:latest

# 4. Deploy (re-deploy with --image preserves existing env + secrets)
gcloud run deploy toporthodontists \
  --image us-central1-docker.pkg.dev/bigswing/cloud-run-source-deploy/toporthodontists:latest \
  --region us-central1 --project bigswing --quiet
```

- macOS Docker backend is **Colima**. If docker can't connect, run `colima start` first.
- Builds **must** be `--platform linux/amd64` (Cloud Run is amd64; an arm64 image will fail to start).
- First-ever deploy (or when changing env/secrets) additionally needs `--set-env-vars` (from `.gcloud-env.yaml`) and `--set-secrets` (`GOOGLE_SERVICE_ACCOUNT_JSON`, `SENDGRID_API_KEY`). Subsequent `--image`-only deploys keep them.
- **Latest deployed revision at time of writing: `toporthodontists-00006`.**

## Git & remotes

- Remote (`.git/config`): **`origin = git@github-sanjay:BrianMarketingGroup/top-orthodontists.git`** (GitHub org **BrianMarketingGroup**, repo **top-orthodontists**). Default branch **`main`**.
- `github-sanjay` is an **SSH host alias** (configured in `~/.ssh/config`) that selects the correct deploy key. Pushing via plain `github.com` is denied for this account — you must use the alias, which the remote URL already encodes.
- Repo-local commit identity is set in `.git/config`: **`sanjay-bmg <sbansal@brianmarketinggroup.com>`**. Keep this identity for commits in this repo (do not commit as a different author).
- Push with `git push origin main`.

## Gotchas & conventions

- **Colima must be running** for any Docker step. `colima start` if `docker` can't connect. All image builds are `--platform linux/amd64`.
- **Don't run `pnpm build` while `pnpm dev` is running** — they share the `.next` directory and will corrupt each other's output. Stop the dev server first.
- **Sheets/email fail soft.** Missing creds → no row / no email, but the API still returns success. If "leads aren't showing up," check (1) `LEADS_SHEET_ID` is set, (2) `GOOGLE_SERVICE_ACCOUNT_JSON` is set and valid base64, and (3) the Sheet is shared as **Editor** with the SA's `client_email`. Inspect Cloud Run logs for `[sheets] Skipping` / errors.
- **Tabs auto-create** (`Applications`, `Contact`, `Top-Spots`); newest application rows are inserted at the top, contact rows too.
- **Featured availability is best-effort / fail-open.** A failed or stale availability check never blocks a submission; the real "1 per city" guarantee is enforced by the unique Top-Spots rows + the submit-time re-filter, not by the live check.
- **Semantic-token theming:** style with `navy`/`teal`/`gold`/`pearl` utility classes generated from `@theme`; never hard-code hex in components. Reskin by editing `globals.css` `@theme`.

**Leftover-template inconsistencies (verified — these are real and worth fixing):**
- `package.json` `"name": "byownervacationrentals"` — cosmetic, but wrong vertical.
- `NEXT_PUBLIC_SITE_URL` is wrong in both `.gcloud-env.yaml` (`topentrepreneurs.com`) and `.env.example` (`topstaffingagencies.com`); should be `toporthodontists.com`.
- `public/robots.txt` `Sitemap:` line points at `https://topentrepreneurs.com/sitemap.xml`.
- `app/contact/page.tsx` still has **vacation-rental copy** ("list your vacation rental property", "October 2026 launch", "Questions about listing your vacation rental?") and uses undefined `cream`/`cream-dark` classes — needs an orthodontics rewrite. (Its `metadata.description` also mentions vacation rentals.)
- **`CityCombobox.tsx` uses `cream` / `cream-dark` classes that don't exist** in this theme (`globals.css` defines `pearl`/`pearl-dark`). Those border/background utilities silently no-op. To match the rest of the form, swap them to `pearl`/`pearl-dark` (the form uses `border-pearl-dark`, `bg-pearl`).
- **`app/template.tsx` applies `.animate-page-in`, which is not defined** in `globals.css` — the intended page-in animation does nothing. Either add the keyframe/utility or remove the class.
- `--font-display` (Georgia) and `--font-sans` (Inter) are declared, but **no font is actually loaded** (no `next/font`); Inter falls back to system-ui.
- `gaMeasurementId` is the placeholder `G-XXXXXXXXXX` — no analytics are wired up.

**Most-recent-session note:** this session did a large UI/UX overhaul — the "futuristic dental" theme, hover/scale effects on all buttons, the **Featured upgrade rendered as checkboxes**, **full state names** in all state dropdowns, **phone-number masking**, the **billing-step validation-flash fix** (`mode:"onTouched"` + `clearErrors` on step advance), a **"Pricing" nav link** (`/#pricing`), a brighter gold, and **duplicate-city prevention** (the `Top-Spots` inventory + `/api/cities/availability` + in-form `takenCities`). The latest deploy was revision **`toporthodontists-00006`**.

## Quick reference

| Item | Value |
|---|---|
| Domain | `toporthodontists.com` |
| Vertical | Orthodontics (orthodontic practice listings) |
| Cloud Run service | `toporthodontists` (project `bigswing`, region `us-central1`) |
| Artifact Registry image | `us-central1-docker.pkg.dev/bigswing/cloud-run-source-deploy/toporthodontists:latest` |
| GitHub repo | `git@github-sanjay:BrianMarketingGroup/top-orthodontists.git` (branch `main`) |
| Commit identity | `sanjay-bmg <sbansal@brianmarketinggroup.com>` |
| Dev port | `3205` (`pnpm dev -- -p 3205`) |
| Container port | `8080` |
| Contact phone | `(866) 317-5489` (`tel:+18663175489`) |
| Contact email | `info@toporthodontists.com` (sales); notifications → `sbansal@brianmarketinggroup.com` |
| Leads Sheet ID | `1YFLzRd0lfFIBIlc16aFODFGgRC_wAM1QJNF8-67PvAE` |
| Launch | August 2026 (pre-launch listings sold now) |
| Pricing | Basic $289/city · Featured $689 first city · $345 each additional (50% off) — one-time annual fee |
