# Flow 2 — Job target

Shell on. Nav: Interviews.

---

## I01 Job targets

**Route:** `/interviews?tab=targets` (default tab if no query).

**Purpose:** See every target and add another.

**Layout:** Page title "Job targets". List of JobTargetCard. Bottom/primary: + Add job target.

**Card content:** Role, company, "Interview in 5 days" or "No date yet", Readiness {n}% or "No sessions yet", View.

**Empty:** "Add a job target to get a preparation plan." + Add job target.

**Loading:** 2 skeleton cards.

**Error:** Retry banner.

**Exit:** View → I04. Add → I02.

---

## I02 Create job target

**Copy:** "Create job target"

| Field | Required |
| --- | --- |
| Company | yes |
| Target role | yes |
| Job description (paste or upload) | no |
| Interview date | no |
| Interview stage | no (default unknown) |

Helper: "You can add the job description later. It is required before a mock interview."

**Create target** disabled without company + role.

**Error:** field-level. Network: banner.

**Exit:** if JD present → I03. else → I04.

**Analytics:** `job_target_created`.

---

## I03 JD intelligence

**Header:** Company, role. "JD analyzed" when ready.

**Role signals:** competency + High / Medium / Low. Not a match score.

**Potential interview areas:** numbered list (order is suggested interview sequence).

**Primary:** Create preparation plan → P01.

Secondary: Skip to target → I04.

**Loading:** "Reading the job description..." skeleton signals.

**Error:** "Could not analyze this JD." Retry. Skip uses a generic Lead area list.

**Empty JD:** should not land here; I02 skipped I03.

**Analytics:** `jd_analysis_completed`.

**AI:** Job Engine only. No portfolio comparison.
