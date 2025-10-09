# OneVibe_webapp
Niv's Web app

## Product Requirements Document (PRD)

# OneVibe Prompt-Coding Playbook
A hands-on, copy-paste guide to build OneVibe with V0 for the front-end, Cursor for the back-end, and GitHub (main + feature branches). Use this as your PRD companion + day-to-day checklist.

## 0) Quick Start Map
- Draft PRD → lock scope for v0.1 (MVP).
- Create monorepo on GitHub → `onevibe` with `/apps/web` (V0 export) and `/apps/api` (Cursor backend).
- Prototype UI in V0 → export code → drop into `/apps/web`.
- Implement API in Cursor → Express/Next API routes in `/apps/api` (or `/apps/web/app/api` if Next.js).
- Wire to Supabase (auth + DB) and ENV keys.
- Local run both apps → contract tests.
- Feature branches → PRs → merge to main.
- Deploy (e.g., Vercel for web, Render/Fly/railway for API) and connect to Supabase.

## 1) PRD (Product Requirements Document) — Minimal, Actionable Template

### 1.1 Problem & Goal
**Problem:** Students meet many people at uni or events but forget their names or lose contact. Current networking tools are too formal or digital-only.

**Goal:** Make real-world human connection effortless by merging physical identity (hoodie tag) and digital profile (scanable code) — connecting people through shared vibe and individuality.

### 1.2 Target Users
- University students and young professionals (18–30 years old).
- People who value individuality, style, and connection.

### 1.3 Scope v0.1 (MVP)
**Core user stories (max 6):**
1. As a user, I can sign up/login via email OTP (Supabase Auth).
2. I can create/edit my profile (name, pic, bio, links).
3. I can generate and view my 4×4 binary pattern code (unique ID for hoodie patch).
4. I can scan someone's code using my camera and view their profile.
5. I can see my previously scanned people under Discover.
6. Admin can view a simple moderation dashboard (optional v0.2).

**Non-goals (v0.1):** AR glasses integration, payment gateway, hoodie store, chat feature.

### 1.4 Success Metrics
- 20+ users sign up within pilot week.
- 10+ successful scan connections per day during launch.
- < 60s onboarding time.

### 1.5 System Diagram (v0.1)
```
Web (Next.js / Vercel) ↔ Supabase (Auth + DB + Storage)
API layer: Next.js API routes handle profile, scan, discover.
Database: Supabase handles users, patterns, scans.
```

### 1.6 Data Model
- `profiles(id, user_id, handle, display_name, bio, avatar_url, links jsonb, created_at)`
- `binary_markers(id, user_id, pattern_16bit int, svg_url, created_at)`
- `scans(id, scanner_user_id, scanned_user_id, marker_id, created_at)`

### 1.7 Risks
- Camera scanning may fail under poor lighting.
- Privacy concerns with profile visibility.
- Supabase rate limits or auth delays.

### 1.8 Rollout Plan
UNSW student pilot → collect feedback → v0.2 improvements.

## 2) Front-End Plan (V0)
Use V0 prompts to create the UI and export directly into `/apps/web`.

**Pages**
- `/login`: Email OTP.
- `/onboarding`: Name, bio, avatar, pattern generation.
- `/profile`: Editable card.
- `/scan`: Camera view, scan simulation.
- `/discover`: List of scanned profiles.
- `/settings`: Placeholder for later.

**Components**
- ProfileCard, PatternGrid4x4, ScanResultSheet, BottomNav.

## 3) Back-End Plan (Cursor)
Cursor will manage API endpoints inside the same Next.js project.

**Routes**
- `/api/health` → return `{ ok: true }`
- `/api/profile` → get/update current user profile.
- `/api/pattern` → generate/save pattern code.
- `/api/scan` → lookup profile by pattern.
- `/api/discover` → list previously scanned profiles.

**Utilities**
- `lib/pattern.ts` → convert 4×4 grid to 16-bit integer and vice versa.
- `lib/supabase.ts` → Supabase client setup.

## 4) Monorepo Layout
```
onevibe/
  apps/web/           # V0 front-end + API routes
  packages/contracts/ # Shared types
  .env.example
  package.json        # workspace root
```

## 5) Git & Branch Workflow
- `main` = production-ready.
- `feat/*` = feature branches (e.g., `feat/mvp-scan-flow`).
- One branch = both front + back (UI + API built together).
- PR reviewed → merged → deploy via Vercel.

## 6) Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

## 7) SQL Setup (Supabase)
```sql
create table profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null unique,
  handle text unique,
  display_name text,
  bio text,
  avatar_url text,
  links jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table binary_markers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null unique,
  pattern_16bit int not null,
  svg_url text,
  created_at timestamptz default now()
);

create table scans (
  id uuid primary key default gen_random_uuid(),
  scanner_user_id uuid references auth.users not null,
  scanned_user_id uuid references auth.users,
  marker_id uuid references binary_markers,
  created_at timestamptz default now()
);
```

## 8) Deployment Plan
- Deploy to Vercel for front+API.
- Connect Supabase project.
- Set environment variables.
- Auto-deploy from main branch.

## 9) Daily Builder Routine
1. Update PRD when scope changes.
2. Create new `feat/*` branch.
3. Generate UI with V0 → export.
4. Implement API with Cursor → test.
5. Run local dev + commit.
6. Push → open PR → merge.

## 10) Next Steps
- Build MVP scan flow end-to-end in one branch.
- Replace mock scan with Supabase lookup.
- Prepare pitch-ready demo for UNSW Founders program.
