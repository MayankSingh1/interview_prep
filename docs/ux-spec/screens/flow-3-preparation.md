# Flow 3 — Preparation

---

## P01 Time budget

**Route:** `/interviews/:id/plan/generate`

**Copy:** "Prepare for" role, company. Interview date. Days remaining.

"How much time can you prepare?" Chips: 30 min, 1 hr, 2 hr, 4 hr, Custom (minutes input).

**Generate plan** requires a budget.

**Loading:** button "Generating".

**Error:** "Could not generate a plan. Retry."

**Exit:** P02.

Optional NL field on this screen (collapsed): "Describe your week" textarea. Example: "I have evenings only, interview moved up." Submitting uses source `naturalLanguage`.

---

## P02 Generated plan

**Copy:** "Your {n}-day preparation plan"

**Today** section: PlanDayRow blocks with why (score, role importance, high-risk questions).

**Primary:** Start today's plan → starts the first block's practice (Quick or Configure depending on type). Full mock still requires PR03.

**Secondary:** See all days → P03. Edit plan → P04.

**Analytics:** `plan_generated`.

---

## P03 Plan detail

Day list DAY 1…N. Completed days checked. Last day typically Full mock interview.

Tap a day: if future, shows why; if today, Start.

---

## P04 Plan modify

Reorder blocks, change duration, add/remove competency, or NL rewrite: "Compress into 3 days."

Save → P02. Cancel → P03.

**Analytics:** `plan_modified`.

---

## I07 Emergency plan (overlay)

**Trigger:** interview date moves to < 48 hours, or user changes date to tomorrow.

```
Interview moved
Your interview is now tomorrow.
We compressed your preparation plan.

Recommended:
30 min  Leadership
20 min  Portfolio
20 min  Strategy
40 min  Full mock

[ Review plan ]
```

Review plan → P02 with source `emergency`. Dismiss keeps the compressed plan.

**Analytics:** `emergency_plan_shown`.
