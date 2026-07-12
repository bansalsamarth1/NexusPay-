# XTech Banking Ledger — Testing Guide

This document outlines every feature that has been built across the backend and frontend, and provides step-by-step instructions on how to test them. Use this as your reference guide.

## 🚀 1. Starting the Application

You must run both the backend and frontend servers simultaneously.

**Terminal 1 (Backend):**
```bash
cd d:\Transaction
npm run dev
```
*(Runs on http://localhost:3000)*

**Terminal 2 (Frontend):**
```bash
cd d:\Transaction\frontend
npm run dev
```
*(Runs on http://localhost:5173)*

Open your browser to `http://localhost:5173`.

---

## 🧪 2. What to Test (Step-by-Step Flow)

### Step A: Authentication Flow
1. **Register**: Click "Sign Up" on the landing page. Create a new account (e.g., `user1@test.com`).
2. **Auto-Login**: After successful registration, you will be automatically logged in and redirected to the `/dashboard`.
3. **Logout**: Click the "Logout" button at the bottom of the dashboard sidebar. You will be redirected to the login page.
4. **Login**: Log back in using the credentials you just created.
5. **Route Protection**: Try navigating manually to `http://localhost:5173/dashboard` while logged out. You should be redirected back to the login page.

### Step B: Account Creation Flow
1. Once logged into the dashboard as a new user, you will see a prominent **"No Account Yet"** screen.
2. Click **"Create Your Account"**.
3. Review the account features and click **"Open Account Now"**.
4. You should see a green checkmark success animation.
5. Wait 2 seconds — you will automatically be redirected back to the Dashboard.
6. The Dashboard will now show your **Total Balance as ₹0.00**, your Account Status as `ACTIVE`, and your generated Account ID.
7. **Important**: Copy your new `Account ID` (it starts with `6...`), you will need it later.

### Step C: Funding the Account (System User)
Since new accounts start with ₹0.00, you need to seed the account with initial funds. This uses a backend-only admin API.

Open **Postman** (or use `curl`):
1. Register a new user via API (or use an existing one) and manually edit your MongoDB database to set `systemUser: true` for that user.
2. Login as that system user to get their JWT token.
3. Make a POST request to the system funding endpoint:

**POST `http://localhost:3000/api/transaction/system/initial-funds`**
- **Headers**: `Authorization: Bearer <System_User_JWT_Token>`
- **Body (JSON)**:
```json
{
    "toAccount": "<PASTE_THE_ACCOUNT_ID_FROM_STEP_B>",
    "amount": 50000,
    "idempotencyKey": "seed-funds-test-001"
}
```
4. Go back to your frontend browser and refresh the Dashboard. Your balance should now display **₹50,000.00**.

### Step D: Peer-to-Peer Transfer Flow
To test transferring money, you need a second user.
1. Open an **Incognito/Private window** (so your first user stays logged in on the main window).
2. Go to `http://localhost:5173` and Register a *second* user (e.g., `user2@test.com`).
3. Click "Create Your Account" for User 2.
4. Copy User 2's `Account ID` from the dashboard.
5. Switch back to your **Main Window (User 1)** who has ₹50,000.
6. Click **"Transfer Money"** in the sidebar.
7. Notice your "From Account" is automatically filled out.
8. Paste **User 2's Account ID** into the "To Account" field.
9. Enter an amount (e.g., `500`).
10. Click **"Send Money Now"**.
11. You should see a success screen confirming the transfer!

### Step E: Verifying Ledger Balances
1. Go to the **Dashboard** for User 1 — the balance should now be exactly **₹49,500.00**.
2. Go to the **Dashboard** for User 2 (in the Incognito window) — the balance should now be exactly **₹500.00**.
3. (Optional) Try sending `100,000` from User 1. You should see an elegant error message saying **"Insufficient balance"**.

---

## 🛡️ 3. Edge Cases & Error Handling to Verify
- **Bad Passwords**: Try logging in with the wrong password. The form should catch the error and display it cleanly.
- **Double Account Creation**: Try manually navigating to `/dashboard/create-account` after you already have an account. (Note: Currently the backend allows multiple accounts, but the frontend assumes 1 primary account).
- **Insufficient Funds**: Covered in Step E. The transaction is rejected safely.
- **Token Expiry / Blacklist**: If you delete your token from LocalStorage, clicking any protected link kicks you out.
