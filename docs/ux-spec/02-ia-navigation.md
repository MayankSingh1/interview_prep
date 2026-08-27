# Information architecture and navigation

## Destinations

| Nav item | Question it answers | Route |
| --- | --- | --- |
| Home | What should I do? | `/` |
| Practice | Practice anything. | `/practice` |
| Interviews | What interviews am I preparing for? | `/interviews` |
| Progress | Am I improving? | `/progress` |
| Profile | What does the AI know about me? | `/profile` |

Auth and onboarding sit outside the shell until O05 is confirmed.

## Tree

```
/welcome
/sign-in
/onboarding/role
/onboarding/experience
/onboarding/profile
/onboarding/extracting
/onboarding/evidence

/                          Home
/search
/notifications

/practice
/practice/quick
/practice/configure
/practice/context
/practice/mode
/practice/custom

/interview/live
/interview/whiteboard
/interview/time-up

/evaluation
/evaluation/readiness
/evaluation/radar
/evaluation/answers/:qid
/evaluation/concerns
/evaluation/recommended
/evaluation/transcript

/interviews
/interviews/new
/interviews/calendar
/interviews/:id
/interviews/:id/jd
/interviews/:id/plan
/interviews/:id/plan/generate
/interviews/:id/plan/edit

/progress
/progress/radar
/progress/trends
/progress/weaknesses
/progress/recommended
/progress/history

/profile
/profile/documents
/profile/evidence
/profile/roles
/profile/permissions
```

Query flags used in the prototype:

- `/?empty=1` Home with no job targets
- `/interviews?tab=upcoming|active|completed|targets`
- `/interviews/:id/plan?view=days`

## Desktop chrome (SH01)

```
┌─────────────────────────────────────────────────────────────┐
│ Wordmark              Search              Bell     Avatar   │
├──────────────┬──────────────────────────────────────────────┤
│ Home         │  Page title                                  │
│ Practice     │  Breadcrumb when nested                      │
│ Interviews   │                                              │
│ Progress     │  CONTENT                                     │
│ Profile      │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

- Sidebar and canvas share the same paper background. One rule separates them. No colored sidebar.
- Active nav: ink label + 2px accent bar on the inner edge.
- Search opens SH03 as a command overlay (not a separate page on desktop).
- Bell opens SH04 as a panel.
- Avatar opens a menu: Profile, Sign out.

Live interview (`/interview/*`) hides the sidebar. Header shows role, company, timer, mode badge, and End.

## Mobile chrome (SH02)

Bottom tab bar, five items, 44px min hit target. Top bar: page title, search, bell.

Live interview is full screen. Back is "End interview" with confirm.

## Search (SH03)

Queries: job targets, sessions, evidence claims, recommended practices, screens.

Results grouped: Job targets, Sessions, Evidence, Actions.

Empty: "No matches for {query}."

Error: "Search is unavailable. Try again."

## Notifications (SH04)

Types: interview moved (emergency plan), plan ready, session scored, evidence extraction complete, reminder for today's plan.

Empty: "No notifications yet."

Each row: title, time, one action.

## Guards

| Condition | Behavior |
| --- | --- |
| Not signed in | Redirect to `/welcome` |
| Signed in, onboarding incomplete | Redirect to last onboarding step |
| Onboarding complete, no job target | Shell allowed. Home uses H02 empty state. |
| Live session in progress | Warn before navigating away |
| Evaluation exists for session | `/evaluation*` allowed |

## Deep links

Every nested screen is addressable. Evaluation pages share `sessionId` in state or query. Job target detail uses `:id`.
