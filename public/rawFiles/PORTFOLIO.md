# AMAD — Portfolio Technical Overview

> **AMAD** is a full-stack meditation journaling platform where users complete daily spiritual missions, share reflections, interact in real-time, and access AI-powered counseling. The project spans a Spring Boot REST API backend, a Next.js web frontend, and a React Native mobile app.

---

## Tech Stack at a Glance

| Layer | Technologies |
|---|---|
| **Backend** | Spring Boot 2.7, Spring Security, OAuth2, JWT, Spring Data JPA, MySQL / H2, MapStruct, Lombok, WebSocket (STOMP), Stripe SDK |
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript, Recoil, Three.js / React Three Fiber |
| **Mobile** | React Native (Expo 54), Expo Router, Zustand, AsyncStorage, expo-auth-session |
| **Infra / Cloud** | AWS RDS (MySQL), Docker, Vercel-compatible deployment |

---

## Backend — Spring Boot

### Authentication & Security

- **Dual-token JWT system**: access token (120 min) + refresh token (420 min), signed with HMAC-SHA via `jjwt 0.11.5`.
- **JWT Verification Filter**: validates Bearer token on every request; surfaces distinct errors for expired vs. invalid tokens.
- **Google OAuth2 login**: custom `OAuth2MemberSuccessHandler` detects the platform from the OAuth `state` parameter and redirects to either the web frontend or the mobile deep-link URI scheme (`amad://oauth/callback`). New members are automatically provisioned on first login.
- **Custom `AuthorizationRequestRepository`**: persists OAuth state in-memory to support the mobile redirect flow without a server-side session.
- **CORS**: credentials-aware configuration exposing `Authorization` and `Refresh` headers for the frontend token-rotation protocol.

### Domain Architecture

The backend is organized into **12 bounded domains**, each following a strict Controller → Service → Repository → Entity layering:

| Domain | Responsibility |
|---|---|
| **Post** | Journaling entries, likes/dislikes, Bible verse attachment |
| **Member** | Accounts, profiles, intimacy score tracking |
| **Comment** | Threaded comments on posts |
| **AMAD** | Daily spiritual mission CRUD and status tracking |
| **Chat** | Real-time P2P messaging (WebSocket) |
| **AI Chat** | AI counseling integration with quota enforcement |
| **Billing** | Stripe subscription lifecycle management |
| **Follow** | User follow/unfollow graph |
| **Group** | Community group management |
| **Search** | Full-text search across posts and members |
| **Answer** | AI-generated journal responses |
| **Notification** | Lightweight real-time pings via STOMP |

### Billing & Subscription System (Stripe)

Implemented a complete subscription system with **4 membership tiers**:

| Tier | Daily AI Requests | Verse Limit | History |
|---|---|---|---|
| FREE | 3 | 2 | None |
| PREMIUM | 30 | 10 | 30 turns |
| GRACE (3-day window) | 5 | — | — |
| CANCELING (active until period end) | 30 | 10 | 30 turns |

Key endpoints: `POST /billing/checkout-session`, `POST /billing/portal`, `POST /billing/webhook` (handles 6 Stripe event types), `POST /billing/reactivate`, `DELETE /billing/subscription`.

### Real-Time Chat (STOMP over SockJS)

- WebSocket broker configured with `/topic` destination prefix.
- Separate `ChatController` (WebSocket) for message relay and `ChatRestController` (REST) for metadata.
- Notification pings delivered to `/topic/notification/{memberId}` without a dedicated connection per user.

### AI Integration

- Proxies requests to an external Python AI service with a 20-second timeout.
- Per-tier daily quotas are checked before each request.
- Chat history depth is gated by subscription tier.

### Infrastructure

- **Profile-based config**: `application.yml` uses H2 with `ddl-auto: create` for local development; `application-deploy.yml` targets AWS RDS MySQL with `ddl-auto: update`.
- **MapStruct**: compile-time DTO ↔ Entity conversion across 5 mappers, eliminating manual mapping errors.
- **Global exception handling**: `GlobalExceptionAdvice` + `ExceptionCode` enum for consistent JSON error responses.

---

## Frontend — Next.js 14

### Routing & Layout

- **App Router** with two top-level route groups: `(beforeLogin)/` for public pages and `(afterLogin)/` for protected pages.
- **Parallel routes** (`/@modal`) for modal overlays without full navigation.
- 32 distinct routes, 3 nested layout files.

### State Management — Recoil

```typescript
// Persisted to localStorage (survives page refresh)
MemberAtom: { id, nickname, statusImg, email, intimacy, roles }
subscriptionStatusAtom: 'loading' | 'premium' | 'free'

// Session-only
unreadMessageCountAtom: number
```

### API Client Architecture

A single `apiFetch()` core function provides:

1. Automatic Bearer token attachment from Recoil state.
2. On 401: silent retry using the Refresh token.
3. Token rotation: parses new `Authorization` / `Refresh` headers from the 302 response and persists them to localStorage before replaying the original request.
4. Typed `ApiResult<T>` wrapper with a success flag and optional error code.

Ten domain-specific API modules (`PostApi`, `MemberApi`, `BillingApi`, etc.) are built on top of this core.

### 3D UI — React Three Fiber

The landing page features an interactive 3D animated character (`LambModel.tsx`) implemented with Three.js:

- Loads a GLTF model asynchronously via `useGLTF`; wrapped in React `Suspense`.
- Camera auto-fit is computed once on mount using bounding-box math to prevent per-frame jitter.
- Smooth rotation animation via `useFrame`.
- Two-directional lighting with tone mapping for visual polish.

---

## Mobile — React Native (Expo)

- **Expo Router 5** for file-based navigation (mirrors the Next.js App Router pattern).
- **Zustand + AsyncStorage** for persistent auth state (lightweight alternative to Recoil on mobile).
- **expo-secure-store** for sensitive credential storage.
- **Deep-link OAuth callback** (`amad://oauth/callback`): backend detects the `~mobile` suffix in the OAuth `state` parameter and appends JWT tokens as query parameters to the deep link URI instead of setting cookies.

---

## Key Engineering Highlights

### Stateless, Multi-Platform Authentication
A single OAuth2 + JWT flow serves three clients (web browser, Next.js SSR, React Native) by encoding platform context in the OAuth `state` parameter and branching the redirect target accordingly—no session store required.

### Silent Token Rotation
The frontend `apiFetch()` implements a fully transparent refresh cycle. The user is never logged out due to an expired access token during an active session; the 401 is intercepted, the token is rotated, and the original request is replayed—all within a single `async/await` call at the call site.

### Tier-Gated AI Access
AI counseling quotas are enforced server-side before forwarding to the Python service. Billing state transitions (cancellation, grace period expiry) are driven by Stripe webhook events, making the subscription state eventually consistent and resilient to client-side manipulation.

### Profile-Based Environment Switching
A single codebase targets H2 (dev) and MySQL (prod) with zero code changes—only a Spring profile flag. This enabled rapid local development while maintaining production parity.

---

## Project Scale

| Metric | Value |
|---|---|
| Backend Java classes | ~105 |
| Backend lines of code | ~6,800 |
| Frontend TypeScript/React files | ~96 |
| API routes (frontend) | 32 |
| REST API controllers | 10+ |
| Stripe webhook event types handled | 6 |
| Active subscription tiers | 4 |
