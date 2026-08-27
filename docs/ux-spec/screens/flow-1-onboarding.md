# Flow 1 — Onboarding

Linear wizard. Progress 1–5 in a thin header. Back allowed. No app shell.

---

## O01 Target role

**Purpose:** Capture target roles (multi-select).

**Copy:** "What role are you targeting?" "Select all that apply."

**Options:** Product Designer, Senior Product Designer, Lead Product Designer, Design System Lead, UX Designer, Design Manager, Other (reveals text field).

**Primary:** Continue (disabled until 1+ selected).

**States:** Default, disabled continue, Other field error if selected and blank ("Name the role.").

**Exit:** O02.

**Analytics:** `onboarding_role_completed`.

---

## O02 Experience

**Fields:** Years of experience (number), Current role, Current company (optional), Primary domain (select: Fintech, Health, Consumer, B2B SaaS, Marketplace, Other).

**Continue** requires years and current role.

**Exit:** O03.

**Analytics:** `onboarding_experience_completed`.

---

## O03 Build profile

**Copy:** "Build your interview profile" "Upload what you want the AI to know."

Rows: Resume, Portfolio, Projects / Case Studies, Design System Documentation, LinkedIn.

Each row: status (Missing / Uploaded / Added / Connected), action (+ Add, Replace, Connect).

Continue enabled even with zero documents, with helper: "You can add these later. Interviews are weaker without a resume."

**Upload error:** "We could not read this file. Use PDF, DOCX, or TXT under 10 MB."

**LinkedIn:** MVP UI is Connect. Prototype simulates Connected. Real OAuth later.

**Exit:** O04 if any document added, else skip to a minimal O05 ("No evidence yet") or still run O04 with empty set → O05 empty.

**Analytics:** `document_uploaded`.

---

## O04 Evidence extraction

**Copy:** "Analyzing your profile..." then "Finding interview evidence..."

Checklist ticks as Candidate Engine finishes: Resume, Portfolio, Projects, then Experience, Projects, Leadership, Metrics, Design systems, Product decisions.

**Loading:** this screen is the loading state. Minimum 1.2s in prototype.

**Error:** "Resume could not be analyzed." Retry on that row. Continue available: "Review what we found".

**Primary:** Review profile → O05.

**Analytics:** `evidence_extraction_completed`.

---

## O05 Evidence review

**Copy:** "What we found" "{n} interview-relevant evidence points"

Grouped by competency. Each EvidenceCard: quote, Edit, Remove.

Unconfirmed until Confirm profile. Edit opens inline textarea. Remove asks confirm.

**Empty:** "No evidence yet. Upload a resume to extract claims." CTA back to O03.

**Primary:** Confirm profile → Home H01 (or H02 if no job target). Sets `onboardingComplete`.

**Rule:** nothing becomes a fact until this confirm.

**Analytics:** `evidence_confirmed`, `onboarding_completed`.
