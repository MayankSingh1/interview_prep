# Flow 0 — Auth

## A01 Welcome

**Purpose:** State the product and start a profile.

**Entry:** Unsigned user hits any route. **Exit:** Create my profile → O01. Sign in → A02.

**Layout**

```
┌──────────────────────────────────────────┐
│                                          │
│  Prepare for the interview,              │
│  not just the questions.                 │
│                                          │
│  AI-powered interview preparation        │
│  built for product and design careers.   │
│                                          │
│  [ Create my profile ]                   │
│                                          │
│  Already have an account? Sign in        │
└──────────────────────────────────────────┘
```

Centered, no chrome. Primary button. Text link for Sign in.

**Components:** Button, text link.

**States:** Default only. Loading not needed. Error: if create-account API fails later, inline under button (prototype: always succeeds).

**AI:** none.

**Analytics:** `welcome_viewed`, `profile_create_started`.

---

## A02 Sign in

**Purpose:** Return to an existing candidate.

**Entry:** A01 Sign in. **Exit:** success → `/` or last onboarding step.

**Layout:** Email, password, Sign in. Link: Create my profile.

**States:** Empty fields disable Sign in. Error: "Email or password is wrong." Loading: button "Signing in". Prototype: any non-empty email/password succeeds and lands on Home populated.

**Analytics:** `sign_in_succeeded`.
