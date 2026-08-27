# Flow 4 — Practice

Nav: Practice.

---

## PR01 Practice home

**Copy:** "Practice" "What do you want to practice?"

Sections (not a flat grid of identical tiles):

- Mock interview: Full mock interview, Custom interview
- Portfolio: Portfolio interview, Case study
- Product: Product design, Product strategy, Whiteboard
- Leadership: Leadership, Behavioral, Stakeholder conflict, Executive
- Design systems: Design system lead
- Quick practice (full-width row)

Each tile → PR03 with `interviewType` prefilled, except Quick → PR02 and Custom → PR06.

Whiteboard tile → PR03 with type whiteboard, then live L02.

---

## PR02 Quick practice

**No configuration.** Recommendation Engine fills type and focus.

**Copy:** "Based on your recent performance" "Your weakest area: Leadership — 61%" "Recommended: Stakeholder influence"

Time chips: 15, 30, 45, 60. Default 20 if recommendation says 20, mapped to nearest chip plus helper.

**Start** → PR05 mode (still required) then live. Skip AI context: use all granted documents.

**Empty history:** "We do not have scores yet. This session will focus on leadership, the highest-weight gap for Lead roles."

**Analytics:** `quick_practice_started`.

---

## PR03 Configure interview

All fields mandatory:

- Target role
- Company
- Job description (select existing target JD or paste)
- Interview type
- Duration
- Difficulty
- Interviewer personality
- Focus competencies (multi, min 1)

**Continue** disabled until valid. Helper lists missing fields.

If no job target exists: inline create company + role + JD, which creates a JobTarget on continue.

**Exit:** PR04.

**Analytics:** `interview_configured`.

---

## PR04 AI context

**Copy:** "What should the interviewer know?" "Use your interview profile"

Checkboxes for each Document with `grantedToAi` default on if permission allows. JD for the selected target.

Helper: "The interviewer can ask questions based on these materials."

If none selected: warn "The interviewer will use general Lead questions only." Allow start.

**Start interview** → PR05.

---

## PR05 Mode picker

Three stacked choices, not equal feature cards. Each has a name, what the AI will do, and what it will not.

- Coach
- Interviewer
- Hard

**Start** on the selected mode → L01 or L02.

**Analytics:** `interview_mode_selected`.

---

## PR06 Custom practice

Pick any mix of competencies, duration, and one interview type. Then PR03 fields that remain (company, JD) if starting a mock-like session. For drills without a company, company may be "General" and JD optional **only** for custom drills under 30 min. Full mock still requires JD.

Then PR04 → PR05.
