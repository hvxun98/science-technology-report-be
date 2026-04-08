# Backend Phase 1 (MVP) — Walkthrough

## Summary
Built a complete NestJS backend API for the NKG Compass Science & Technology Intelligence Platform, serving all data currently hardcoded in the React frontend.

## Architecture

```mermaid
graph TB
    Client[React FE :5173] --> |HTTP + JWT| API[NestJS API :3001]
    API --> Auth[Auth Module]
    API --> Signals[Signals Module]
    API --> Briefs[Briefs Module]
    API --> Posts[Posts Module]
    API --> Reports[Reports Module]
    API --> Sources[Sources Module]
    API --> Tracker[Tracker Module]
    API --> Geo[Geo Module]
    API --> AI[AI Module]
    Auth --> |bcryptjs + passport-jwt| JWT[JWT Strategy]
    JWT --> |APP_GUARD| Guard[Global JwtAuthGuard]
```

## Files Created (37 files)

| Component | Files |
|---|---|
| Project Config | [package.json](file:///d:/code/client/report-science-technology/science-technology-report-be/package.json), [tsconfig.json](file:///d:/code/client/report-science-technology/science-technology-report-be/tsconfig.json), [tsconfig.build.json](file:///d:/code/client/report-science-technology/science-technology-report-be/tsconfig.build.json), [nest-cli.json](file:///d:/code/client/report-science-technology/science-technology-report-be/nest-cli.json), [.env](file:///d:/code/client/report-science-technology/science-technology-report-be/.env) |
| Core | [src/main.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/main.ts), [src/app.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/app.module.ts) |
| Common | [src/common/decorators/public.decorator.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/common/decorators/public.decorator.ts), [src/common/guards/jwt-auth.guard.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/common/guards/jwt-auth.guard.ts) |
| Auth | [auth.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/auth/auth.module.ts), [auth.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/auth/auth.controller.ts), [auth.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/auth/auth.service.ts), [auth.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/auth/auth.data.ts), [strategies/jwt.strategy.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/auth/strategies/jwt.strategy.ts) |
| Signals | [signals.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/signals/signals.module.ts), [signals.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/signals/signals.controller.ts), [signals.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/signals/signals.service.ts), [signals.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/signals/signals.data.ts) |
| Briefs | [briefs.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/briefs/briefs.module.ts), [briefs.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/briefs/briefs.controller.ts), [briefs.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/briefs/briefs.service.ts), [briefs.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/briefs/briefs.data.ts) |
| Posts | [posts.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/posts/posts.module.ts), [posts.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/posts/posts.controller.ts), [posts.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/posts/posts.service.ts), [posts.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/posts/posts.data.ts) |
| Reports | [reports.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/reports/reports.module.ts), [reports.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/reports/reports.controller.ts), [reports.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/reports/reports.service.ts), [reports.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/reports/reports.data.ts) |
| Sources | [sources.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/sources/sources.module.ts), [sources.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/sources/sources.controller.ts), [sources.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/sources/sources.service.ts), [sources.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/sources/sources.data.ts) |
| Tracker | [tracker.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/tracker/tracker.module.ts), [tracker.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/tracker/tracker.controller.ts), [tracker.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/tracker/tracker.service.ts), [tracker.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/tracker/tracker.data.ts) |
| Geo | [geo.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/geo/geo.module.ts), [geo.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/geo/geo.controller.ts), [geo.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/geo/geo.service.ts), [geo.data.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/geo/geo.data.ts) |
| AI | [ai.module.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/ai/ai.module.ts), [ai.controller.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/ai/ai.controller.ts), [ai.service.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/ai/ai.service.ts) |

## API Endpoints (24 routes)

| Module | Endpoint | Method | Auth |
|---|---|---|---|
| **Auth** | `/api/auth/register` | POST | 🔓 Public |
| | `/api/auth/login` | POST | 🔓 Public |
| | `/api/auth/profile` | GET | 🔒 JWT |
| **Signals** | `/api/signals/tech-groups` | GET | 🔒 JWT |
| | `/api/signals/alerts` | GET | 🔒 JWT |
| | `/api/signals/ticker` | GET | 🔓 Public |
| **Briefs** | `/api/briefs` | GET | 🔒 JWT |
| | `/api/briefs/agents` | GET | 🔒 JWT |
| | `/api/briefs/:id` | GET | 🔒 JWT |
| **Posts** | `/api/posts` | GET | 🔒 JWT |
| | `/api/posts/configs` | GET | 🔒 JWT |
| | `/api/posts/:id` | GET | 🔒 JWT |
| **Reports** | `/api/reports` | GET | 🔒 JWT |
| | `/api/reports/generate` | POST | 🔒 JWT |
| | `/api/reports/:id` | GET | 🔒 JWT |
| | `/api/reports/:id` | PATCH | 🔒 JWT |
| **Sources** | `/api/sources` | GET | 🔒 JWT |
| | `/api/sources/tiers` | GET | 🔒 JWT |
| | `/api/sources/social-feed` | GET | 🔒 JWT |
| **Tracker** | `/api/tracker/kpis` | GET | 🔒 JWT |
| | `/api/tracker/table` | GET | 🔒 JWT |
| **Geo** | `/api/geo/profiles` | GET | 🔒 JWT |
| | `/api/geo/belfer-weights` | GET | 🔒 JWT |
| | `/api/geo/tmr` | GET | 🔒 JWT |
| | `/api/geo/supply-chain` | GET | 🔒 JWT |
| **AI** | `/api/ai/chat` | POST | 🔒 JWT |

## Verification Results

| Test | Result |
|---|---|
| TypeScript compilation | ✅ 0 errors |
| All 9 modules loaded | ✅ All dependencies initialized |
| All 24 routes mapped | ✅ Confirmed in NestJS startup log |
| Public ticker (no auth) | ✅ Returns 8 ticker messages |
| Protected endpoint (no token) | ✅ Returns 401 Unauthorized |
| Login → JWT token | ✅ Returns valid `accessToken` |
| CORS enabled for `:5173` | ✅ Configured in [main.ts](file:///d:/code/client/report-science-technology/science-technology-report-be/src/main.ts) |

## How to Run

```bash
cd science-technology-report-be
npm install
npm run start:dev
# Server starts on http://localhost:3001/api
```

## Default Credentials

| Username | Password | Role |
|---|---|---|
| `admin` | `admin123` | admin |
| `analyst` | `analyst123` | analyst |
