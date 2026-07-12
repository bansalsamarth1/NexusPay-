# XTech Frontend — Full Build Plan (steps.md)

## Current State

### Backend APIs Available
| # | Method | Endpoint | Auth | Purpose |
|---|--------|----------|------|---------|
| 1 | POST | `/api/auth/register` | ❌ | Register a new user |
| 2 | POST | `/api/auth/login` | ❌ | Login & receive JWT |
| 3 | POST | `/api/auth/logout` | 🔒 | Logout & blacklist token |
| 4 | POST | `/api/account/` | 🔒 | Create a bank account |
| 5 | GET | `/api/account/:id/balance` | 🔒 | Get account balance |
| 6 | POST | `/api/transaction/` | 🔒 | Transfer money (user → user) |
| 7 | POST | `/api/transaction/system/initial-funds` | 🔒 System | Seed funds (admin) |

### Frontend Already Built
- ✅ Landing page (Navbar, Hero, Stats, Features, CardTypes, DashboardLedger preview, FAQ, Footer)
- ✅ Design system (glass cards, neon buttons, credit card CSS, animations)

---

## Pages to Create

| Page | Route | Purpose | Backend APIs Used |
|------|-------|---------|-------------------|
| Landing | `/` | Marketing homepage (already done) | — |
| Register | `/register` | New user signup form | `POST /api/auth/register` |
| Login | `/login` | User login form | `POST /api/auth/login` |
| Dashboard | `/dashboard` | Main account overview after login | `GET /api/account/:id/balance` |
| Transfer | `/dashboard/transfer` | Send money to another account | `POST /api/transaction/` |
| Create Account | `/dashboard/create-account` | Open a new bank account | `POST /api/account/` |

---

## Stage 1 — Routing & Layout Infrastructure

**Goal**: Set up React Router, create the page shell components, and establish a layout system.

### Tasks
- `[x]` Install `react-router-dom`
- `[x]` Create a `pages/` directory with skeleton page components:
  - `LandingPage.jsx` — move current App.jsx content here
  - `RegisterPage.jsx`
  - `LoginPage.jsx`
  - `DashboardPage.jsx`
  - `TransferPage.jsx`
  - `CreateAccountPage.jsx`
- `[x]` Create layouts:
  - `PublicLayout.jsx` — wraps Landing/Login/Register (has the marketing Navbar + Footer)
  - `DashboardLayout.jsx` — wraps all `/dashboard/*` routes (has sidebar + header with user info & logout)
- `[x]` Set up route config in `App.jsx` using `<BrowserRouter>`, `<Routes>`, `<Route>`
- `[x]` Add a `ProtectedRoute.jsx` wrapper that redirects to `/login` if no token exists
- `[x]` Update Navbar `Login`/`Sign Up` buttons to use `<Link>` navigation

---

## Stage 2 — Auth Context & API Layer

**Goal**: Build the authentication state management and a reusable API service.

### Tasks
- `[x]` Create `src/api/axios.js` — a pre-configured Axios instance with `baseURL` pointing to the backend, and an interceptor that attaches the JWT token from localStorage to every request
- `[x]` Create `src/context/AuthContext.jsx`:
  - Stores `user` object and `token` in state
  - Exposes `login(email, password)`, `register(name, email, password)`, `logout()` functions
  - Persists token to `localStorage`
  - On mount, checks localStorage for existing token and restores session
- `[x]` Configure Vite proxy in `vite.config.js` to forward `/api` requests to `http://localhost:3000` (avoids CORS issues during development)
- `[x]` Install `axios`

---

## Stage 3 — Register & Login Pages

**Goal**: Build the auth pages and connect them to the backend.

### Tasks
- `[x]` Build `RegisterPage.jsx`:
  - Glass card form centered on page with ambient background blobs
  - Fields: Name, Email, Password (all using `.glass-input` styling)
  - "Sign Up" neon button
  - Link to Login page at bottom ("Already have an account? Login")
  - On submit → call `AuthContext.register()` → redirect to `/dashboard`
  - Error state: show inline validation errors returned by the API
- `[x]` Build `LoginPage.jsx`:
  - Same glass card layout as Register
  - Fields: Email, Password
  - "Login" neon button
  - Link to Register page at bottom
  - On submit → call `AuthContext.login()` → redirect to `/dashboard`
- `[x]` Test full auth flow: register → auto-redirect → dashboard

---

## Stage 4 — Dashboard Layout & Account Overview

**Goal**: Build the main dashboard shell and the account overview page.

### Tasks
- `[x]` Build `DashboardLayout.jsx`:
  - Left sidebar (glass panel, 240px): logo, nav links (Dashboard, Transfer, Create Account), logout button at bottom
  - Top header bar: greeting ("Welcome, {name}"), account badge
  - Main content area (right side)
  - Mobile: sidebar collapses into a hamburger menu
- `[x]` Build `DashboardPage.jsx`:
  - On mount: fetch balance from `GET /api/account/:id/balance`
  - If no account exists yet: show a prominent "Create Your Account" CTA card that links to `/dashboard/create-account`
  - If account exists: show the balance overview tiles (Total Balance, Currency)
  - Show a static transaction history section (same design as the landing page DashboardLedger component, but now using real data when we have it)
- `[x]` Store the user's `accountId` in AuthContext or a separate AccountContext after fetching

> [!IMPORTANT]
> We need to persist the `accountId` somewhere after the user creates an account. The backend currently doesn't have a "list my accounts" endpoint. We should either add one to the backend, or store the accountId in localStorage after account creation.

---

## Stage 5 — Create Account Page

**Goal**: Let users open a new bank account from the dashboard.

### Tasks
- `[x]` Build `CreateAccountPage.jsx`:
  - A visually appealing page with a large neon-bordered card showing account details (currency: INR)
  - A "Create Account" neon button
  - On success: show success animation/toast, save returned `accountId`, redirect to `/dashboard`
  - If user already has an account: redirect to dashboard with a message

---

## Stage 6 — Transfer Money Page

**Goal**: Let users send money to another account.

### Tasks
- `[x]` Build `TransferPage.jsx`:
  - Glass card form:
    - "From Account" (auto-filled, read-only — user's own account)
    - "To Account" (text input — recipient's account ID)
    - "Amount" (number input with currency symbol)
    - "Idempotency Key" (auto-generated UUID, hidden from user)
  - "Send Money" neon button with confirmation step
  - Loading state during transaction processing
  - Success state: green checkmark animation, transaction details
  - Error state: display API error (e.g., "Insufficient balance")
- `[x]` Install `uuid` package for generating idempotency keys
- `[x]` After successful transfer, refresh balance on dashboard

---

## Stage 7 — Polish & Final Integration

**Goal**: Wire up remaining loose ends, add toast notifications, and polish UX.

### Tasks
- `[ ]` Add a toast/notification system (e.g., `react-hot-toast`) for success/error messages across the app
- `[ ]` Implement logout flow: call `POST /api/auth/logout`, clear localStorage, redirect to `/`
- `[ ]` Wire up the landing page "Get Started" and "Sign Up" buttons to route to `/register`
- `[ ]` Wire up the landing page "Login" button to route to `/login`
- `[ ]` Add CORS configuration to the backend (`cors` npm package) for production
- `[ ]` Final visual review: ensure all pages match the neon/glass design system
- `[ ]` Responsive checks: test on mobile widths

---

## Open Questions

> [!WARNING]
> **Missing backend endpoint**: There is no `GET /api/account/` (list user's accounts) endpoint. When the user logs in, we need to know their `accountId` to fetch balance. Options:
> 1. Add a new `GET /api/account/` backend route that returns all accounts for the logged-in user (recommended)
> 2. Store accountId in localStorage after creation and hope it persists

> [!NOTE]
> **Transaction history**: There is no `GET /api/transaction/` (list transactions) endpoint. The dashboard currently shows mock data. We can either:
> 1. Add a backend endpoint to fetch transaction history (recommended for later)
> 2. Keep mock data for now and add it as a future feature

---

## Execution Order Summary

```
Stage 1  →  Routing & Layouts           (no backend needed)
Stage 2  →  Auth Context & API Layer    (foundation for all API calls)
Stage 3  →  Register & Login Pages      (first backend connection)
Stage 4  →  Dashboard & Balance         (core user experience)
Stage 5  →  Create Account              (account creation flow)
Stage 6  →  Transfer Money              (core transaction feature)
Stage 7  →  Polish & Final Integration  (production-ready)
```

Each stage is independently testable. We will build and verify one stage at a time before moving to the next.
