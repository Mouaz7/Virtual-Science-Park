<div align="center">

<img src="docs/images/banner.svg" alt="Virtual Science Park" width="100%">

<h3>Weekly, evidence-backed opportunities for every Blue Science Park member</h3>

<p>
  <a href="https://github.com/Mouaz7/Virtual-Science-Park/actions/workflows/checks.yml"><img alt="Checks" src="https://github.com/Mouaz7/Virtual-Science-Park/actions/workflows/checks.yml/badge.svg"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres_%2B_pgvector-3ecf8e?logo=supabase&logoColor=white">
  <img alt="Inngest" src="https://img.shields.io/badge/Jobs-Inngest-6366f1">
  <a href="LICENSE"><img alt="License: All rights reserved" src="https://img.shields.io/badge/License-All_rights_reserved-c0392b"></a>
</p>

<p>
  <a href="#getting-started"><b>Getting started</b></a> ·
  <a href="#screenshots"><b>Screenshots</b></a> ·
  <a href="#how-it-works"><b>How it works</b></a> ·
  <a href="docs/README.md"><b>Documentation</b></a>
</p>

</div>

---

Every Blue Science Park (BSP) member company gets a short, ranked list of
funding calls, testbeds, events and partners that may fit it this week, with
the source of every line. The system never calls a company "eligible": it says
**"potential match"**, and the decision stays with people.

## Contents

- [Screenshots](#screenshots)
- [What it does](#what-it-does)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Themes](#themes)
- [Deployment](#deployment)
- [Good to know](#good-to-know)
- [Ground rules](#ground-rules)
- [Documentation](#documentation)

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/images/landing-light.png" alt="Start page, light theme"></td>
    <td width="50%"><img src="docs/images/landing-dark.png" alt="Start page, dark theme"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Start page</b>, light theme</sub></td>
    <td align="center"><sub><b>Start page</b>, dark theme</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/explore-list-light.png" alt="Explore: every opportunity as a list"></td>
    <td><img src="docs/images/explore-timeline-light.png" alt="Explore: funding call deadlines by month"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Explore</b>: every opportunity, with filters</sub></td>
    <td align="center"><sub><b>Explore</b>: deadlines by month</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/explore-map-light.png" alt="Explore: test facilities on a map"></td>
    <td><img src="docs/images/explore-list-dark.png" alt="Explore in the dark theme"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Explore</b>: test facilities on a map</sub></td>
    <td align="center"><sub><b>Explore</b>, dark theme</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/sign-in-light.png" alt="Sign-in page, light theme"></td>
    <td><img src="docs/images/sign-in-dark.png" alt="Sign-in page, dark theme"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Sign in</b>, light theme</sub></td>
    <td align="center"><sub><b>Sign in</b>, dark theme</sub></td>
  </tr>
</table>

## What it does

| | Screen | For | What it shows |
|---|---|---|---|
| 📅 | **Your week** (`/week`) | Members | This week's cards: each match with why it fits, the next step, what is still unsure, and its source. Save, add to calendar, ask BSP staff |
| 🏢 | **Profile** (`/profile`) | Members | The company profile built from public pages, every claim with its quote; members add private priorities |
| 🧭 | **Explore** (`/explore`) | Everyone | Every opportunity as a list, a deadline timeline or a testbed map, with filters |
| 🔎 | **Scout** (`/scout`) | Members | Ask a research question; Scout searches the store, the funders and the web and writes a cited brief |
| 💬 | **Copilot** (side panel, `/copilot`) | Members | A chat assistant that answers from the member's own data, inside a written scope policy |
| ✅ | **Trust report** (`/trust`) | Everyone | Quote check, link health, source status, evals and the red-team run |
| 🛠️ | **Staff views** (`/staff/*`) | BSP staff | Compare two members, the ecosystem map, questions from members, service checks |

The interface is in English and Swedish (on part of the screens so far), in a
light or a dark theme. A weekly digest email sends the same cards.

## How it works

```mermaid
flowchart LR
    A[BSP member pages] --> B[Page fetcher]
    B --> C["Profiler<br/>claims + quotes"]
    C --> D{Quote check}
    E[Funders, events, testbeds] --> F["Collectors<br/>(nightly)"]
    F --> G[Opportunities]
    D --> H[Tagger + embeddings]
    G --> H
    H --> I["Matcher<br/>SQL + pgvector"]
    I --> J["Judge<br/>keep or reject, and why"]
    J --> K["Your week cards"]
```

- **Every claim has a quote.** The profiler only keeps a claim when its quote
  is found word for word in the stored page text.
- **Ranking is code, judging is a model.** The matcher ranks with SQL and
  pgvector; a model then keeps or rejects each match and writes why. Code
  checks every model answer before anyone sees it.
- **The database decides who sees what.** Row-level security in Postgres
  keeps each company's private data to that company; staff never read chats.
- **Jobs chain themselves.** Inngest runs the nightly collect, enrich and
  match jobs, and re-ranks a company within seconds after a profile change.

The [technical reference](docs/architecture/technical-reference.md) explains
every part in detail.

## Tech stack

| Part | Built with |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui |
| Database | Supabase (Postgres, Auth, row-level security) with pgvector; Drizzle ORM and migrations |
| Jobs and schedules | Inngest |
| Models | Claude API: Haiku 5.5 and Sonnet 5.5 (`lib/model.ts`) |
| Embeddings | Voyage AI (`voyage-4`, 1024 dimensions) |
| Email | Resend |
| Page text | Mozilla Readability, cheerio, linkedom |
| Tests | Vitest (unit and integration), Playwright (browser, with accessibility checks) |
| Hosting | Netlify |

## Getting started

> [!CAUTION]
> This code is not open source. The steps below are for people who have the
> copyright holder's written permission to run it. See [License](#license).

### Requirements

- Node.js 22.12 or newer (`.nvmrc` pins 24, which CI and Netlify use)
- Git
- Docker Desktop, for a local Supabase database

### 1. Install

```bash
git clone https://github.com/Mouaz7/Virtual-Science-Park.git
cd Virtual-Science-Park
npm ci
cp .env.example .env.local
```

### 2. Fill in `.env.local`

`.env.example` lists every name with a comment. What each feature needs:

| For | Names |
|---|---|
| Anything at all (database, sign-in) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `DATABASE_URL`, `DEMO_USER_PASSWORD` |
| Jobs on your machine | `INNGEST_DEV=1` (already set in `.env.example`) |
| Every model call: profiler, tagger, judge, trend notes, connections, Scout, Copilot | `ANTHROPIC_API_KEY` |
| Embeddings | `VOYAGE_API_KEY` |
| Scout's general web search (optional) | `TAVILY_API_KEY` or `BRAVE_SEARCH_API_KEY` |
| The weekly digest email | `RESEND_API_KEY` and `APP_URL` |
| The deployed site only | `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY`, `APP_URL` (and no `INNGEST_DEV`) |

> [!IMPORTANT]
> Never commit `.env.local`. `npm run check:services` and `npm run check:models`
> test the keys and print PASS or FAIL without showing a value.

### 3. Set up a database

**Local (recommended for development)**, with Docker Desktop running:

```bash
npm run supabase:start   # prints the local URL and keys; `npx supabase status` shows them again
```

Put the printed URL, publishable key and secret key in `.env.local` (the
`DATABASE_URL` in `.env.example` already points at the local database), set a
`DEMO_USER_PASSWORD` of 12 or more characters, then:

```bash
npm run db:setup         # migrations, sample data and the four demo accounts
```

**Hosted**: point `DATABASE_URL` and the Supabase names at a hosted Supabase
project instead. On a new, empty project run `npm run db:setup` once; after
that only `npm run db:migrate` and `npm run db:demo-users`, because
`db:seed` writes sample values over real members.

### 4. Start the app

```bash
npm run dev           # the site: http://localhost:3000
npm run inngest:dev   # second terminal: the jobs, http://127.0.0.1:8288
```

Jobs only run while `inngest:dev` is running. After adding or changing a job,
re-sync it with `curl -X PUT http://localhost:3000/api/inngest`.

### 5. Sign in

Open http://localhost:3000/sign-in. All four demo accounts share the password
in `DEMO_USER_PASSWORD`.

| Account | Role | Lands on |
|---|---|---|
| `techinova@demo.vsp.test` | Member, Techinova | `/week` |
| `embeddedart@demo.vsp.test` | Member, EmbeddedArt | `/week` |
| `malvacom@demo.vsp.test` | Member, Malvacom | `/week` |
| `staff@demo.vsp.test` | BSP staff | `/staff/compare` |

### 6. Fill it with data

A new database holds only sample data. **No keys needed** for the
opportunities: `npm run collect -- all` reads the public funders, events and
testbeds, which fills Explore. With the model and embedding keys set and both
servers running, run the rest of the pipeline once, in this order:

1. Import the members: send the event `app/members.import.requested` with `{}`.
2. Profile them: send `app/members.profile.requested` with `{}`.
3. `npm run enrich` (tags and embeddings).
4. `npm run match`, `npm run judge`, `npm run trends`, `npm run cards`.
5. Optional: `npm run connections`, `npm run check:links`, `npm run eval`.

Send an event from the Inngest dev server (http://127.0.0.1:8288, "Send
event"), or:

```bash
curl -X POST http://127.0.0.1:8288/e/dev -H "Content-Type: application/json" \
  -d '{"name":"app/members.profile.requested","data":{}}'
```

## Testing

| Command | What it runs | Needs |
|---|---|---|
| `npm run lint` | ESLint | Nothing |
| `npm run typecheck` | Route types and `tsc --noEmit` | Nothing |
| `npm run test:unit` | Unit tests | Nothing |
| `npm test` | Unit and integration tests (`tests/`, `*.integration.test.ts`) | A database with `db:setup` done; the integration tests skip themselves without one |
| `npm run build` | Production build | Nothing |
| `npm run e2e` | Playwright walk-through of the demo screens, with accessibility checks | A running site (`BASE_URL`, default http://localhost:3000) and the demo accounts |
| `npm run check` | Lint, typecheck, unit tests and build in one go, the same as CI | Nothing |

- The tests that need pipeline data (the ranking and the Copilot tools) also
  skip themselves until the pipeline has run. `*.live.test.ts` calls a model
  and runs only with `COPILOT_LIVE=1`.
- `E2E_SKIP_COPILOT=1 npm run e2e` leaves out the two Copilot questions. The
  browser tests for "Your week", Scout, the Trust report and the staff views
  expect real cards, briefs and evals: run the pipeline first.
- CI (`.github/workflows/checks.yml`) runs lint, typecheck, unit tests and the
  build on every push and pull request.

## Scripts

The ones used most. The [technical reference](docs/architecture/technical-reference.md#scripts)
lists every script and its options.

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm run check` | Everything CI checks, before you push |
| `npm run db:setup` | Migrations, sample data and demo accounts (`db:migrate`, `db:seed`, `db:demo-users`) |
| `npm run db:generate` | New migration from a change to `lib/db/schema.ts` |
| `npm run check:services` / `check:models` | One test call per hosted service / per Claude feature |
| `npm run collect -- <source\|all>` | Fetch opportunities from one source or all |
| `npm run enrich` | Tag and embed new opportunities and companies |
| `npm run match` / `judge` / `cards` | Rank, judge and build "Your week" cards |
| `npm run scout -- <slug> "<question>"` | One Scout brief from the command line |
| `npm run eval` | Store the evals behind the Trust report |
| `npm run profile:status` / `sources:status` / `cost` | Read-only status reports |

Every script loads `.env.local` itself. Scripts write with the database
owner's rights, which bypass row-level security: against a hosted database,
try `--dry` first where a script has it.

## Project structure

```
app/            screens and API routes (Next.js App Router)
components/     shared UI: header, theme and language switches, Copilot panel, data labels, shadcn/ui
lib/            all logic, one folder per part (profiler, collectors, matcher, judge, copilot, scout, theme, ...)
  db/           Drizzle schema and the database clients
  inngest/      the background jobs and their schedules
drizzle/        SQL migrations, including the row-level security policies
scripts/        one file per npm script
data/           hand-entered sources, sample data, recorded demo runs
messages/       interface texts in English and Swedish
tests/          integration and security tests
e2e/            Playwright browser tests
eval/           Copilot red-team cases and the last run
docs/           documentation by topic, and the images in this README (docs/README.md is the index)
supabase/       local Supabase configuration
proxy.ts        sign-in and role redirects (Next.js 16's middleware)
```

## Themes

The site has two themes, switched with the moon and sun button in the header
and remembered in a cookie:

- **Light** (the default): white, with the sea blue of the Blekinge coast as
  the one strong colour and a deep teal beside it.
- **Dark**: soft deep-sea slate (`#242c35`) with soft white text, never black, so it is easy on the eyes,
  with light sea-blue accents, faint stars and a gold glass orb on the start
  page.

Every colour is a token in [`app/globals.css`](app/globals.css), so a screen
follows the theme without changes; [`/design`](app/design/page.tsx) shows
every component in both. In both themes every text colour has at least 5:1
contrast on its background (WCAG AA asks for 4.5:1); switching theme fades the colours over, and the Playwright run
checks every screen's headings, names and labels.

## Deployment

The site runs on Netlify with a hosted Supabase project and Inngest Cloud.
Netlify deploys `main` on every push.

1. Set the variables from `.env.example` in Netlify (never `INNGEST_DEV`).
2. Push to `main`, or merge a pull request into it.
3. After the deploy, sync the jobs: `curl -X PUT https://<your-site>.netlify.app/api/inngest`.

The [deploy checklist](docs/operations/deploy-checklist.md) has every step,
the checks before and after, and how to roll back.

## Good to know

- **The app stops answering at http://localhost:3000?** Start what it needs
  again: Docker Desktop, then `npm run supabase:start`, then `npm run dev`.
  The data stays in Docker between restarts.
- **Screens are empty?** A new database only holds sample data. Run
  `npm run collect -- all` for real opportunities (no keys needed), and the
  rest of the pipeline for "Your week", Scout and the Trust report (see
  [step 6](#6-fill-it-with-data)).
- **Forgot the demo password?** Set a new `DEMO_USER_PASSWORD` in
  `.env.local` and run `npm run db:demo-users`.
- **A public link for others to try** needs your own Netlify site, a hosted
  Supabase project and the Claude and Voyage keys: see [Deployment](#deployment).

## Ground rules

- **"Potential match", never "eligible".** Code checks in the judge, Scout and
  the Copilot refuse eligibility words, and a browser test checks the labels.
- **Every line has a source**, and simulated, hand-entered or cached data is
  always labelled as such. Quotes are never translated.
- **Request paths read as the signed-in user** (`withUserDb()`), so
  row-level security applies; only jobs and scripts use `getDb()`.
- **Secrets stay out of the repo.** Only `.env.example` is committed.

## Documentation

[`docs/README.md`](docs/README.md) is the index. Good places to start:

| Document | What it covers |
|---|---|
| [Solution explainer](docs/architecture/solution-explainer.md) | The one-page overview |
| [Technical reference](docs/architecture/technical-reference.md) | Every part in detail |
| [Quality and boundaries](docs/quality/quality-and-boundaries.md) | What is measured and how |
| [Security review](docs/quality/security-review.md) | Findings and fixes |
| [Project status](docs/operations/project-status.md) | Known limitations and next steps |

## License

Copyright © 2026 [Mouaz7](https://github.com/Mouaz7). **All rights reserved.**

This repository is published for viewing only. You may not copy, modify,
distribute or use any part of it, for a company or anyone else, commercially or
not, or use it to train AI models, without written permission. Forking it on
GitHub does not give you those rights. The full terms are in [LICENSE](LICENSE).

---

<div align="center">
<sub>Built by <a href="https://github.com/Mouaz7">Mouaz7</a> for Blue Science Park, Karlskrona.</sub>
</div>
