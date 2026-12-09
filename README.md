<div align="center">

# ⚡ Denira Desktop

### Autonomous Inshorts-Style Music News & Editorial Platform for Desktop Displays

working link: https://denira-the-music-news-platform-ex6d8hqg4-nilu10.vercel.app/

[![CI Status](https://github.com/nilaksh200/Denira--The-music-news-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/nilaksh200/Denira--The-music-news-platform/actions/workflows/ci.yml)
[![Hourly Ingestion Cron](https://github.com/nilaksh200/Denira--The-music-news-platform/actions/workflows/ingest.yml/badge.svg)](https://github.com/nilaksh200/Denira--The-music-news-platform/actions/workflows/ingest.yml)
[![Next.js](https://img.shields.io/badge/Next.js-14_App_Router-black?logo=next.js)](https://nextjs.org/)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)](https://python.org/)
[![GroqCloud](https://img.shields.io/badge/Groq-openai%2Fgpt--oss--20b-f55036?logo=groq)](https://groq.com/)
[![Supabase](https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?logo=supabase)](https://supabase.com/)
[![Zero Cost](https://img.shields.io/badge/Cost_Architecture-$0_%2F_%E2%82%B90_Permanent-success)](#-hard-cost-ceiling-permanent-zero-cost-0--0)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

<p align="center">
  <b>Denira Desktop</b> reimagines digital music journalism by adapting the high-velocity, rapid-consumption Inshorts paradigm specifically for desktop monitors and widescreen browser experiences.
</p>

[Key Features](#-key-features) •
[Architecture](#-system-architecture) •
[Zero-Cost Model](#-hard-cost-ceiling-permanent-zero-cost-0--0) •
[Quick Start](#-quick-start--installation) •
[Editorial Standards](#-editorial-integrity--card-standards) •
[CI/CD & Automation](#-cicd--automation)

</div>

---

## 📖 Overview

Traditional music publications are fragmented across noisy websites loaded with aggressive ad banners, autoplay video embeds, gossip clickbait, and endless responsive feeds designed primarily for mobile screens that look uninspired on desktop monitors.

**Denira Desktop** solves this with an autonomous, zero-cost editorial engine and a purpose-built desktop interface:
- **Desktop-First 50/50 Horizontal Split**: Fixed 900×520px cards with rich media cover art on the left and punchy, publication-grade reporting on the right.
- **Strict Inshorts Editorial Constraints**: Headlines strictly **< 12 words**, summaries strictly **50 to 60 words**, and 100% verified outbound links to primary sources.
- **Autonomous Hourly Pipeline**: Gathers from **40+ global music sources**, performs SHA-256 deduplication, balances across genres, and synthesizes 10 fresh editorial cards every hour using high-speed GroqCloud LLM inference.
- **Permanent Zero-Cost Guarantee ($0 / ₹0)**: Built entirely within cloud free-tier allocations across GitHub Actions, GroqCloud, Supabase, and Vercel.

---

## ✨ Key Features

- **🎯 Desktop-First Deck UI**: Full viewport snap-scroll card deck (`100vw` × `100vh`) engineered for monitors and laptops — zero infinite-scroll fatigue.
- **⌨️ Fluid Keyboard & Gesture Navigation**:
  - `↓` / `Space` / `j` : Next story
  - `↑` / `k` : Previous story
  - `Home` / `End` : Jump to first / last story
  - Precision wheel and trackpad swipe transitions with hardware debounce.
- **🎸 7 Core Music Genres**: Curated across `Electronic`, `Rock & Indie`, `Hip-Hop`, `Pop`, `Metal`, `Audio & Gear`, and `Discovery`.
- **🏷️ Instant Client-Side Genre Filtering**: Filter active cards on the fly without reloading or layout shift.
- **🔍 100% Source Provenance**: Transparent attribution to premier outlets (*Pitchfork*, *Resident Advisor*, *Stereogum*, *NME*, *XXL*, *The Quietus*, *Bandcamp Daily*, *Metal Injection*, etc.).
- **⚡ Incremental Static Regeneration (ISR)**: Next.js edge caching ensures instantaneous card delivery with sub-second page loads.
- **🛡️ Built-in Offline Fallbacks**: High-fidelity offline editorial dataset ensures seamless local development and demoing even before database connection.

---

## 🏛️ System Architecture

```
                    ┌──────────────────────────────────────────────┐
                    │    40+ Global Music Feeds & Communities      │
                    │  (Pitchfork, Resident Advisor, NME, XXL...)  │
                    └──────────────────────┬───────────────────────┘
                                           │
                                  [ Hourly Cron Trigger ]
                                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                               AUTONOMOUS INGESTION ENGINE                               │
│  backend/pipeline.py                                                                    │
│                                                                                         │
│   1. Async Harvester (httpx)      ─► Ingests 450+ raw articles across 44 RSS feeds      │
│   2. SHA-256 Hasher               ─► Generates deterministic url_hash keys               │
│   3. Database Pre-Filter          ─► Queries Supabase to eliminate existing items       │
│   4. Fair Genre Balancer          ─► Distributes candidate slots across 7 music genres  │
│   5. GroqCloud LLM (AsyncGroq)    ─► Synthesizes structured JSON cards in < 2 seconds   │
│   6. Idempotent Upsert            ─► ON CONFLICT (url_hash) DO NOTHING via pooler       │
└──────────────────────────────────────────┬──────────────────────────────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                           SUPABASE POSTGRESQL (CLOUD STORAGE)                           │
│  - articles table with B-Tree indexes on (published_at DESC) and (genre, published_at)  │
│  - Connection pooling via Supavisor (Port 6543)                                         │
└──────────────────────────────────────────┬──────────────────────────────────────────────┘
                                           │
                                 [ Next.js ISR Fetch ]
                                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                             DENIRA DESKTOP FRONTEND (CLIENT)                            │
│  frontend/src/app/page.tsx & components/DesktopDeck.tsx                                 │
│                                                                                         │
│   ┌───────────────────────────────────┬─────────────────────────────────────────────┐   │
│   │   Left Container (50% Media)      │       Right Container (50% Editorial)       │   │
│   │   - Full-bleed photography        │       - Genre badge + Source & Timestamp    │   │
│   │   - Genre-matched fallback art    │       - Headline (< 12 words)               │   │
│   │   - Ambient gradient overlay      │       - Editorial Summary (50-60 words)     │   │
│   │                                   │       - Outbound "Read Full Story" link     │   │
│   └───────────────────────────────────┴─────────────────────────────────────────────┘   │
│   - Desktop Keyboard Control (`j`/`k`, `Space`, Arrows) + Wheel Snapping                │
│   - Genre Filter Bar + Real-time Card Progress Tracker                                  │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 💰 Hard Cost Ceiling: Permanent Zero-Cost ($0 / ₹0)

Denira is engineered strictly for **$0 recurring operational expenditure**. All services operate cleanly within their permanent free tiers:

| Layer | Provider | Free Tier Allocation | Denira Utilization | Guardrail |
| :--- | :--- | :--- | :--- | :--- |
| **Pipeline Runner** | **GitHub Actions** | Unlimited (Public Repos) / 2,000 min/mo | ~1.5 min per hourly run (~1,080 min/mo) | Ephemeral script execution, no persistent VMs |
| **AI Inference** | **GroqCloud** | 200,000 Tokens/Day, 1,000 Requests/Day | ~10 cards/hour = 240 cards/day (~70k TPD) | Structured JSON prompt, bounded token generation |
| **Database** | **Supabase** | 500 MB PostgreSQL, pooled connections | ~240 rows/day = ~15 MB/year | Indexed URL hashes, lightweight text storage |
| **Web Hosting** | **Vercel** | 100 GB Bandwidth, Edge Functions | ~2-5 GB/mo with Next.js ISR caching | Incremental Static Regeneration (revalidate: 6h) |

---

## 📰 Editorial Integrity & Card Standards

Every article persisted to the database and presented in the deck must satisfy non-negotiable editorial guardrails enforced in [`backend/summarizer/groq_client.py`](backend/summarizer/groq_client.py):

1. **Headline (`< 12 words`)**:
   - Punchy, factual, objective, and in active voice.
   - Clickbait, sensationalism, and excessive punctuation are strictly filtered out.
2. **Editorial Summary (`50 to 60 words`)**:
   - Concise, publication-grade inverted pyramid summary answering:
     *What happened? Who is involved? What is the musical or industry impact?*
3. **Genre Classification**:
   - Strictly classified into one primary category: `Electronic`, `Hip-Hop`, `Rock & Indie`, `Pop`, `Metal`, `Audio & Gear`, or `Discovery`.
4. **Attribution & Transparency**:
   - Explicit attribution to the original reporting source.
   - Direct, verified outbound link (`link`) opening the original article.
5. **High-Resolution Visual Media**:
   - Original article thumbnail or genre-curated high-resolution fallback artwork.

---

## 🗂️ Project Structure

```
denira/
├── .agent/                             # Agent guidelines and design system specifications
│   ├── design-system.md                # Desktop UI tokens, layout rules, and color palette
│   └── rules.md                        # Architecture, async I/O, and zero-cost constraints
├── .github/
│   └── workflows/
│       ├── ci.yml                      # Continuous Integration (Python checks & Next.js build)
│       └── ingest.yml                  # Hourly scheduled cron pipeline (harvest & synthesize)
├── backend/                            # Ephemeral Python Ingestion & Editorial Pipeline
│   ├── db/
│   │   ├── client.py                   # Pooled PostgreSQL client & idempotent upsert handler
│   │   └── schema.sql                  # Idempotent database schema & indexes
│   ├── ingestion/
│   │   ├── feeds.py                    # 40+ RSS/Atom sources and genre directory
│   │   └── scraper.py                  # High-concurrency async feed & article harvester
│   ├── summarizer/
│   │   ├── groq_client.py              # Async Groq API client with model fallback & validation
│   │   └── prompt_template.py          # Strict Inshorts prompt engineering & schema rules
│   ├── pipeline.py                     # CLI entrypoint for hourly ingestion cycles
│   └── requirements.txt                # Python dependencies (httpx, groq, psycopg2, feedparser)
├── frontend/                           # Next.js 14 Desktop Web Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css             # Tailwind base styles and card snap mechanics
│   │   │   ├── layout.tsx              # Root HTML shell & meta configuration
│   │   │   └── page.tsx                # ISR page component fetching initial cards
│   │   ├── components/
│   │   │   ├── DesktopDeck.tsx         # 50/50 horizontal deck, keyboard listeners, filter bar
│   │   │   └── MusicCard.tsx           # Individual card presentation & outbound source action
│   │   └── lib/
│   │       ├── supabase.ts             # Supabase client & built-in fallback dataset
│   │       └── types.ts                # TypeScript interfaces for cards, genres, and filters
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
├── .env.example                        # Template environment configuration
├── AGENTS.md                           # Autonomous agent directives and operational boundary rules
└── README.md                           # Project documentation
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- **Node.js** (v18.17+ or v20+)
- **Python** (v3.11+)
- **Git**
- *(Optional)* Free accounts on [GroqCloud](https://console.groq.com) and [Supabase](https://supabase.com)

---

### 1. Clone the Repository
```bash
git clone https://github.com/nilaksh200/Denira--The-music-news-platform.git
cd Denira--The-music-news-platform
```

---

### 2. Configure Environment Variables
Copy `.env.example` to create your local `.env`:
```bash
cp .env.example .env
```

| Variable | Description | Where to Get |
| :--- | :--- | :--- |
| `GROQ_API_KEY` | GroqCloud API Authentication Token | [console.groq.com/keys](https://console.groq.com/keys) |
| `GROQ_MODEL` | Inference model (default: `openai/gpt-oss-20b`) | Optional (defaults to `openai/gpt-oss-20b`) |
| `DATABASE_URL` | Supabase Transaction Pooler URI (port 6543) | Supabase Dashboard → Settings → Database |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project API URL | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anonymous API key | Supabase Dashboard → Settings → API |

> [!NOTE]
> If credentials are not provided, Denira automatically boots in **offline fallback mode**: the pipeline runs in deterministic simulation (`--dry-run`), and the frontend renders an offline set of curated music cards.

---

### 3. Database Initialization (Supabase)
In your Supabase project, navigate to the **SQL Editor** and run the contents of:
```sql
-- See backend/db/schema.sql
```
This idempotently creates the `articles` table, sets up the unique `url_hash` constraint, and configures the `published_at` and `genre` indexes.

---

### 4. Backend Pipeline (Data Ingestion & Synthesis)
Set up the Python virtual environment:
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt
```

Run an autonomous ingestion cycle:
```bash
# Dry run (simulates harvest & synthesis without writing to DB)
python backend/pipeline.py --limit 5 --dry-run

# Live execution (harvests, summarizes, and writes to Supabase)
python backend/pipeline.py --limit 10
```

---

### 5. Frontend Desktop Application
```bash
cd frontend

# Install Node dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your desktop browser.

---

## 🔄 CI/CD & Automation

Denira features automated workflows powered by GitHub Actions in [`.github/workflows/`](.github/workflows/):

### 1. Continuous Integration (`ci.yml`)
Triggered automatically on every `push` and `pull_request` targeting `main`:
- **Backend Job**: Validates Python 3.11 syntax, checks module imports, and executes an end-to-end dry-run pipeline test.
- **Frontend Job**: Installs dependencies with `npm ci`, verifies TypeScript types, and compiles the Next.js production build.

### 2. Hourly Scheduled Ingest (`ingest.yml`)
- Runs **every hour (`cron: 0 * * * *`)** on an ephemeral Ubuntu runner.
- Executes `python backend/pipeline.py --limit 10`.
- Ingests candidates, filters duplicates against Supabase, invokes GroqCloud API for structured synthesis, and commits fresh cards to PostgreSQL.
- Can also be manually dispatched via the **Actions** tab on GitHub with custom limit and dry-run flags.

---

## ⌨️ Desktop Navigation Controls

| Key / Gesture | Action |
| :--- | :--- |
| `↓` or `Space` or `j` | Advance to the **next** editorial card |
| `↑` or `k` | Return to the **previous** editorial card |
| `Home` | Snap directly to the **first** card in the deck |
| `End` | Snap directly to the **latest** card in the deck |
| **Mouse Wheel Down** | Discrete step to next card (debounced) |
| **Mouse Wheel Up** | Discrete step to previous card (debounced) |
| **Genre Buttons** | Instant genre filtering (`All`, `Electronic`, `Rock`, `Hip-Hop`, etc.) |

---

## 📄 License

This project is licensed under the terms of the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with precision for desktop music enthusiasts. Engineered strictly for $0 permanent cloud overhead.</sub>
</div>
