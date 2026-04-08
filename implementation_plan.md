# Backend Phase 1 (MVP) — NestJS API

Build a NestJS backend that serves all data currently hardcoded in the React frontend. Phase 1 uses **in-memory mock data** (no DB yet — that's Phase 2). Each module exposes REST endpoints that the FE can consume.

## Project Structure

```
science-technology-report-be/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── common/
│   │   ├── decorators/public.decorator.ts   # @Public() to skip JWT
│   │   └── guards/jwt-auth.guard.ts         # Global JWT guard
│   ├── auth/             # JWT login, register, profile
│   ├── signals/          # techGroups, signalAlerts, tickerMessages
│   ├── briefs/           # dailyBriefs, aiAgentActivity
│   ├── posts/            # POSTS (articles + strategic analysis)
│   ├── reports/          # WEEKLY_REPORTS (generate + CRUD)
│   ├── sources/          # osintSources, signalTiers, socialFeed
│   ├── tracker/          # nghiQuyet57 KPIs, table data
│   ├── geo/              # countryProfiles, belferWeights, ASPI TMR, supply chain
│   └── ai/               # Mock AI chat endpoint
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── nest-cli.json
└── .env
```

---

## Proposed Changes

### Initialization

#### [NEW] package.json, tsconfig.json, nest-cli.json, .env
- Initialize NestJS project with `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`
- Install auth packages: `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`, `bcryptjs`
- Enable CORS for `http://localhost:5173`
- Server runs on port `3001`
- `.env`: `JWT_SECRET=nkg-compass-secret-2026`, `JWT_EXPIRES_IN=7d`

---

### JWT Authentication Strategy

> [!IMPORTANT]
> All API endpoints are **protected by JWT by default** via a global `APP_GUARD`. Only endpoints decorated with `@Public()` are accessible without a token.

#### [NEW] `src/common/decorators/public.decorator.ts`
- Custom `@Public()` decorator using `SetMetadata('isPublic', true)`

#### [NEW] `src/common/guards/jwt-auth.guard.ts`
- Extends `AuthGuard('jwt')`, checks for `isPublic` metadata to skip auth
- Registered as `APP_GUARD` in `AppModule` → applies globally to all controllers

#### Public (unauthenticated) endpoints:
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/signals/ticker` (for the LIVE ticker bar, no login needed)

---

### Module 0 — Auth

#### [NEW] `src/auth/auth.module.ts`
#### [NEW] `src/auth/auth.controller.ts`
#### [NEW] `src/auth/auth.service.ts`
#### [NEW] `src/auth/auth.data.ts` (in-memory user store for Phase 1)
#### [NEW] `src/auth/strategies/jwt.strategy.ts`

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/auth/register` | POST | 🔓 Public | Register new user (username, password, name) |
| `/api/auth/login` | POST | 🔓 Public | Login → returns `{ accessToken }` |
| `/api/auth/profile` | GET | 🔒 JWT | Get current user profile from token |

In-memory mock users (Phase 1, no DB):
```json
{ "id": 1, "username": "admin", "password": "$bcrypt...", "name": "Admin NKG", "role": "admin" }
```

---

### Module 1 — Signals

#### [NEW] `src/signals/signals.module.ts`
#### [NEW] `src/signals/signals.controller.ts`
#### [NEW] `src/signals/signals.service.ts`
#### [NEW] `src/signals/signals.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/signals/tech-groups` | GET | All tech groups with trends & signals |
| `/api/signals/alerts` | GET | Signal alerts (filterable by severity) |
| `/api/signals/ticker` | GET | Ticker messages array |

Data model sourced from: [techSignals.js](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/data/techSignals.js) → `techGroups`, `signalAlerts`, `tickerMessages`

---

### Module 2 — Daily Briefs

#### [NEW] `src/briefs/briefs.module.ts`
#### [NEW] `src/briefs/briefs.controller.ts`
#### [NEW] `src/briefs/briefs.service.ts`
#### [NEW] `src/briefs/briefs.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/briefs` | GET | All daily briefs |
| `/api/briefs/:id` | GET | Single brief by ID |
| `/api/briefs/agents` | GET | AI agent activity status |

Data model sourced from: [dailyBriefs.js](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/data/dailyBriefs.js) → `dailyBriefs`, `aiAgentActivity`

---

### Module 3 — Posts

#### [NEW] `src/posts/posts.module.ts`
#### [NEW] `src/posts/posts.controller.ts`
#### [NEW] `src/posts/posts.service.ts`
#### [NEW] `src/posts/posts.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/posts` | GET | All posts (query: `?signal=strong&source=Reuters`) |
| `/api/posts/:id` | GET | Single post with strategic analysis |

Data model sourced from: [posts.js](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/data/posts.js) → `POSTS`

---

### Module 4 — Reports

#### [NEW] `src/reports/reports.module.ts`
#### [NEW] `src/reports/reports.controller.ts`
#### [NEW] `src/reports/reports.service.ts`
#### [NEW] `src/reports/reports.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/reports` | GET | All weekly reports |
| `/api/reports/:id` | GET | Single report |
| `/api/reports/generate` | POST | Mock AI report generation |
| `/api/reports/:id` | PATCH | Update report (status, sections) |

Data model sourced from: [ReportsPage.jsx](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/pages/ReportsPage.jsx) → `WEEKLY_REPORTS`

---

### Module 5 — Sources (Monitoring)

#### [NEW] `src/sources/sources.module.ts`
#### [NEW] `src/sources/sources.controller.ts`
#### [NEW] `src/sources/sources.service.ts`
#### [NEW] `src/sources/sources.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/sources` | GET | All OSINT sources (query: `?category=gov`) |
| `/api/sources/tiers` | GET | Signal tier definitions |
| `/api/sources/social-feed` | GET | Social listening feed |

Data model sourced from: [osintSources.js](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/data/osintSources.js) → `osintSources`, `signalTiers`, `socialFeed`

---

### Module 6 — Tracker (Nghị quyết 57)

#### [NEW] `src/tracker/tracker.module.ts`
#### [NEW] `src/tracker/tracker.controller.ts`
#### [NEW] `src/tracker/tracker.service.ts`
#### [NEW] `src/tracker/tracker.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/tracker/kpis` | GET | All NQ57 KPIs with sub-progress |
| `/api/tracker/table` | GET | NQ57 strategy table |

Data model sourced from: [nghiQuyet57.js](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/data/nghiQuyet57.js) → `nghiQuyet57KPIs`, `nghiQuyetTable`

---

### Module 7 — Geo (Geopolitical)

#### [NEW] `src/geo/geo.module.ts`
#### [NEW] `src/geo/geo.controller.ts`
#### [NEW] `src/geo/geo.service.ts`
#### [NEW] `src/geo/geo.data.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/geo/profiles` | GET | Country tech competition profiles |
| `/api/geo/belfer-weights` | GET | Belfer tech weights |
| `/api/geo/tmr` | GET | ASPI Technology Monopoly Risk |
| `/api/geo/supply-chain` | GET | Supply chain risk items |

Data model sourced from: [geoProfiles.js](file:///d:/code/client/report-science-technology/science-technology-report-fe/src/data/geoProfiles.js)

---

### Module 8 — AI (Mock Chat)

#### [NEW] `src/ai/ai.module.ts`
#### [NEW] `src/ai/ai.controller.ts`
#### [NEW] `src/ai/ai.service.ts`

| Endpoint | Method | Description |
|---|---|---|
| `/api/ai/chat` | POST | Mock AI chat (returns canned response after delay) |

---

## Verification Plan

### Automated
```bash
npm run start:dev

# 1. Register + Login
curl -X POST http://localhost:3001/api/auth/register -H "Content-Type: application/json" \
  -d '{"username":"test","password":"123456","name":"Test User"}'

TOKEN=$(curl -s -X POST http://localhost:3001/api/auth/login -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r .accessToken)

# 2. Public endpoint (no token needed)
curl http://localhost:3001/api/signals/ticker

# 3. Protected endpoints (with token)
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/signals/tech-groups
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/posts
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/reports
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/auth/profile

# 4. Verify 401 without token
curl http://localhost:3001/api/posts   # → 401 Unauthorized
```

### Manual
- Verify all protected endpoints return `401` without a valid JWT
- Verify all endpoints return the same data structures as the FE mock data files
- Confirm CORS allows requests from `localhost:5173`
