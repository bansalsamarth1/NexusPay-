# NexusPay

> A full-stack digital banking and ledger simulator built with React, Express, MongoDB, and a double-entry-style transaction model.

NexusPay allows users to register, open digital accounts, view ledger-derived balances, receive initial test funds from a privileged system account, and transfer money to other accounts.

The project is designed as a learning-focused implementation of core fintech backend concepts such as:

- JWT authentication
- Protected APIs
- Account ownership
- Idempotent payment requests
- Debit and credit ledger entries
- Atomic database transactions
- Append-only financial records
- Email notifications

> **Important:** NexusPay is an educational project and is not ready for real-money or production banking use.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Core Features](#core-features)
- [Architecture](#architecture)
- [How a Transfer Works](#how-a-transfer-works)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Data Model](#data-model)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Testing the Application](#testing-the-application)
- [Current Limitations](#current-limitations)
- [Recommended Improvements](#recommended-improvements)
- [License](#license)

---

## Project Overview

NexusPay is a MERN-style full-stack application that models a basic digital payment platform.

Unlike a simple wallet application that directly stores and updates a `balance` field, NexusPay calculates an account's balance from its ledger history:

```text
Account Balance = Total Credits - Total Debits
```

Every successful peer-to-peer transfer creates:

1. One transaction record
2. One `DEBIT` ledger entry for the sender
3. One `CREDIT` ledger entry for the receiver

The transaction and both ledger entries are intended to be committed together through a MongoDB session.

---

## Core Features

### Authentication

- User registration
- User login
- Password hashing with `bcryptjs`
- JWT-based authentication
- Authentication through bearer tokens or cookies
- Logout using token blacklisting
- Protected frontend routes

### Account Management

- Create a digital account
- List accounts belonging to the logged-in user
- View an account's current status and currency
- Calculate balance from ledger entries
- Support account states:
  - `ACTIVE`
  - `FROZEN`
  - `CLOSED`
- Default account currency: `INR`

### Payments and Ledger

- Transfer funds between account IDs
- Validate account existence and status
- Check the sender's ledger-derived balance
- Use a unique idempotency key for each transfer
- Track transaction states:
  - `PENDING`
  - `COMPLETED`
  - `FAILED`
  - `REVERSED`
- Create matching debit and credit entries
- Prevent normal update and delete operations on ledger entries
- Add initial test funds through a privileged system-user endpoint

### Frontend

- Responsive React interface
- Landing page
- Registration and login pages
- Protected dashboard
- Account creation page
- Balance display
- Transfer form
- Framer Motion animations
- Tailwind CSS styling
- Vite development proxy for `/api`

### Notifications

- Registration email
- Successful-transfer email
- Gmail OAuth2 integration through Nodemailer

---

## Architecture

```mermaid
flowchart LR
    U[User Browser] --> F[React + Vite Frontend]
    F -->|HTTP /api| E[Express API]

    E --> A[Authentication Module]
    E --> AC[Account Module]
    E --> T[Transaction Module]

    A --> DB[(MongoDB)]
    AC --> DB
    T --> DB

    T --> TR[Transaction Records]
    T --> L[Debit and Credit Ledger Entries]

    A --> M[Email Service]
    T --> M
    M --> G[Gmail OAuth2]
```

### Application Layers

| Layer | Responsibility |
|---|---|
| React frontend | User interface, routing, forms, local authentication state |
| Express routes | Map HTTP endpoints to controllers |
| Authentication middleware | Validate JWTs and attach the authenticated user |
| Controllers | Handle registration, accounts, balances, and transfers |
| Mongoose models | Define users, accounts, transactions, ledger entries, and blacklisted tokens |
| MongoDB | Persist application and financial records |
| Nodemailer | Deliver registration and transaction emails |

---

## How a Transfer Works

```mermaid
sequenceDiagram
    participant User
    participant UI as React Frontend
    participant API as Express API
    participant DB as MongoDB
    participant Mail as Email Service

    User->>UI: Enter recipient account and amount
    UI->>UI: Generate UUID idempotency key
    UI->>API: POST /api/transaction
    API->>API: Authenticate JWT
    API->>DB: Load source and destination accounts
    API->>DB: Check existing idempotency key
    API->>API: Validate account states
    API->>DB: Calculate sender balance from ledger
    API->>DB: Start database transaction
    API->>DB: Create PENDING transaction
    API->>DB: Create sender DEBIT entry
    API->>DB: Create receiver CREDIT entry
    API->>DB: Mark transaction COMPLETED
    API->>DB: Commit database transaction
    API->>Mail: Send success notification
    API-->>UI: Return completed transaction
```

### Why the Ledger Matters

A directly editable balance can be overwritten without explaining how the money moved.

A ledger provides a history of movements:

```text
Account A
+ ₹10,000 CREDIT
- ₹2,500 DEBIT
----------------
= ₹7,500 balance
```

This creates a clearer audit trail and is closer to how financial systems represent monetary movements.

---

## Technology Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- Framer Motion
- Lucide React
- UUID

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- cookie-parser
- Nodemailer
- dotenv

---

## Project Structure

```text
NexusPay-/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── controllers/
│       │   ├── account.controller.js
│       │   ├── auth.controller.js
│       │   └── transaction.controller.js
│       ├── db/
│       │   └── db.js
│       ├── middleware/
│       │   └── auth.middleware.js
│       ├── models/
│       │   ├── account.model.js
│       │   ├── blacklistToken.model.js
│       │   ├── ledger.model.js
│       │   ├── transaction.model.js
│       │   └── user.model.js
│       ├── routes/
│       │   ├── account.routes.js
│       │   ├── auth.routes.js
│       │   └── transaction.routes.js
│       └── services/
│           └── email.services.js
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api/
│       │   └── axios.js
│       ├── components/
│       │   ├── ProtectedRoute.jsx
│       │   ├── layout/
│       │   ├── sections/
│       │   └── ui/
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── CreateAccountPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── LandingPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   └── TransferPage.jsx
│       └── App.jsx
│
├── frontend.md
├── steps.md
├── test.md
└── README.md
```

---

## Data Model

### User

| Field | Description |
|---|---|
| `email` | Unique login email |
| `name` | User's display name |
| `password` | bcrypt-hashed password |
| `systemUser` | Hidden flag for privileged initial-funding operations |

### Account

| Field | Description |
|---|---|
| `user` | Owner of the account |
| `status` | `ACTIVE`, `FROZEN`, or `CLOSED` |
| `currency` | Defaults to `INR` |

The account does not store a mutable balance. Its balance is calculated from ledger entries.

### Transaction

| Field | Description |
|---|---|
| `fromAccount` | Sender account ID |
| `toAccount` | Receiver account ID |
| `amount` | Transfer amount |
| `status` | Transaction lifecycle state |
| `idempotencyKey` | Unique client-generated request key |

### Ledger Entry

| Field | Description |
|---|---|
| `account` | Account affected by the movement |
| `transaction` | Related transaction |
| `amount` | Movement amount |
| `type` | `DEBIT` or `CREDIT` |

### Blacklisted Token

Stores logged-out JWTs until their three-day expiration period ends.

---

## API Reference

Protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```

### Authentication

#### Register

```http
POST /api/auth/register
```

```json
{
  "name": "Samarth Bansal",
  "email": "samarth@example.com",
  "password": "strong-password"
}
```

#### Login

```http
POST /api/auth/login
```

```json
{
  "email": "samarth@example.com",
  "password": "strong-password"
}
```

#### Logout

```http
POST /api/auth/logout
```

---

### Accounts

#### Create Account

```http
POST /api/account/
```

No request body is required. The account is linked to the authenticated user.

#### List the Logged-in User's Accounts

```http
GET /api/account/
```

#### Get Account Balance

```http
GET /api/account/:accountId/balance
```

The requested account must belong to the authenticated user.

---

### Transactions

#### Transfer Funds

```http
POST /api/transaction/
```

```json
{
  "fromAccount": "SOURCE_ACCOUNT_ID",
  "toAccount": "RECIPIENT_ACCOUNT_ID",
  "amount": 500,
  "idempotencyKey": "a-unique-uuid"
}
```

#### Add Initial Test Funds

```http
POST /api/transaction/system/initial-funds
```

This endpoint requires an authenticated user whose `systemUser` field is `true`.

```json
{
  "toAccount": "RECIPIENT_ACCOUNT_ID",
  "amount": 10000,
  "idempotencyKey": "another-unique-uuid"
}
```

---

## Getting Started

### Prerequisites

Install:

- Node.js and npm
- MongoDB Atlas or another MongoDB deployment that supports multi-document transactions
- Git
- Gmail OAuth2 credentials only when email notifications are required

### 1. Clone the Repository

```bash
git clone https://github.com/bansalsamarth1/NexusPay-.git
cd NexusPay-
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret

# Optional: required for Gmail notifications
EMAIL_USER=your_email@gmail.com
CLIENT_ID=your_google_oauth_client_id
CLIENT_SECRET=your_google_oauth_client_secret
REFRESH_TOKEN=your_google_oauth_refresh_token
```

Start the API:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:3000
```

### 3. Configure the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend normally runs on:

```text
http://localhost:5173
```

Vite proxies frontend requests beginning with `/api` to the backend on port `3000`.

---

## Testing the Application

A simple end-to-end flow is:

1. Register User A.
2. Create an account for User A.
3. Register User B.
4. Create an account for User B.
5. Prepare a privileged system user and its account.
6. Use the initial-funds endpoint to credit User A.
7. Log in as User A.
8. Transfer money from User A's account to User B's account.
9. Verify both balances through the balance endpoint.

### Preparing a System User

Normal registration creates users with:

```json
{
  "systemUser": false
}
```

For local development, promote a dedicated test user directly in the database:

```javascript
db.users.updateOne(
  { email: "system@nexuspay.local" },
  { $set: { systemUser: true } }
)
```

Then log in as that user, create its account, and use its JWT for the initial-funds endpoint.

> Use this only for local testing. A production-grade funding or treasury workflow requires stronger administrative controls and audit approval.

---

## Current Limitations

The current repository is a strong learning project, but several areas must be addressed before production use:

1. **Source-account ownership is not enforced during transfers.**  
   The backend loads the supplied `fromAccount` by ID but does not currently verify that it belongs to the authenticated user.

2. **Transaction error handling is incomplete.**  
   Database operations should use `try/catch/finally`, abort failed sessions, close sessions reliably, and mark failed transactions appropriately.

3. **The dashboard uses only the first account.**  
   The backend permits multiple accounts, but the frontend treats `accounts[0]` as the primary account.

4. **Transaction history is not implemented.**  
   The dashboard currently displays a static empty-state message because no transaction-history API is available.

5. **JWT storage needs hardening.**  
   The frontend stores the token in `localStorage`, while the backend also sets a cookie without explicit `httpOnly`, `secure`, and `sameSite` options.

6. **Input and business validation need strengthening.**  
   Add strict validation for positive finite amounts, same-account transfers, currency compatibility, request schemas, and maximum limits.

7. **Ledger protection is application-level.**  
   Mongoose hooks block common update and delete methods, but this is not cryptographic immutability or protection from direct database access.

8. **Initial funding is a simplified simulation.**  
   The system-account debit is not backed by a treasury, settlement, or controlled money-creation model.

9. **Automated tests are missing.**  
   Unit, integration, security, and concurrency tests should be added.

10. **Branding is inconsistent.**  
    The repository is named NexusPay, while parts of the frontend currently display `XTech`.

11. **Some frontend claims exceed the implementation.**  
    Text such as “military-grade ledger encryption” should be removed unless corresponding encryption controls are implemented and documented.

---

## Recommended Improvements

### Priority 0 — Security and Money Integrity

- Verify `fromAccount.user === req.user._id` before any transfer.
- Validate `amount` as a finite number greater than zero.
- Reject transfers where source and destination accounts are the same.
- Add transactional `try/catch/finally` handling with rollback.
- Use secure, HTTP-only authentication cookies or another hardened token strategy.
- Add rate limiting, security headers, request validation, and audit logs.

### Priority 1 — Functional Completeness

- Add paginated transaction-history APIs.
- Display real recent transactions on the dashboard.
- Add an account selector for users with multiple accounts.
- Add transfer receipts and transaction details.
- Implement controlled reversal transactions rather than modifying ledger entries.
- Add account freezing and closing workflows.

### Priority 2 — Engineering Quality

- Add unit and integration tests.
- Test duplicate idempotency requests and simultaneous transfers.
- Add centralized error handling and structured logging.
- Add OpenAPI/Swagger documentation.
- Add Docker and Docker Compose.
- Add CI checks for linting, tests, and dependency scanning.
- Add environment-specific configuration.
- Add monitoring and operational metrics.

---

## Suggested Test Cases

| Scenario | Expected Result |
|---|---|
| Valid login | JWT returned |
| Incorrect password | `401 Unauthorized` |
| Balance request for another user's account | Rejected |
| Transfer with insufficient balance | Rejected |
| Transfer to frozen account | Rejected |
| Duplicate idempotency key | Original status returned or duplicate rejected |
| Successful transfer | One debit and one credit entry created |
| Failure during ledger creation | Entire database transaction rolled back |
| Same source and destination account | Rejected |
| Negative, zero, `NaN`, or infinite amount | Rejected |
| Non-system user uses initial-funds endpoint | `403 Forbidden` |

---

## Disclaimer

NexusPay is a portfolio and educational project. It does not currently include all controls required for:

- Real-money custody
- Regulatory compliance
- KYC or AML
- Fraud detection
- PCI DSS
- Strong customer authentication
- Settlement and reconciliation
- Key management
- Disaster recovery
- Production-grade auditing

Do not use it to process real funds or sensitive banking data.

---
