# Flow 6 — Evaluation

Do not open on a giant report. Progressive disclosure.

Report nav (sub-nav or stepper): Complete, Readiness, Radar, Answers, Concerns, Next, Transcript.

---

## E01 Interview complete

**Copy:** role, company. ReadinessScore. One or two sentence synthesis. Example: "You demonstrated strong product execution but inconsistent evidence of organizational influence."

**Primary:** View detailed report → E02.

**Loading:** "Scoring your interview..." skeleton score.

**Error:** "Scoring delayed. Transcript is saved." Retry.

**Analytics:** `evaluation_viewed`.

---

## E02 Readiness

Overall %. Role rows (Senior, Lead, Design System Lead). CompetencyBar list.

Empty role row: n/a until Role Engine has data.

---

## E03 Radar

CompetencyRadar. "Your strongest area: UX craft" "Your biggest gap: Leadership"

---

## E04 Answer analysis

Question prompt, total score, framework bars, evidence depth /10, lead-level evidence label.

Prev / next question. Strongest/weakest flagged.

---

## E05 Interviewer concerns

ConcernList. Priority order.

Empty: "No major concerns. Practice to keep this level."

---

## E06 Recommended practice

Three RecommendationCards. Primary Start recommended practice → PR02 or configured session with type prefilled.

**Analytics:** `recommendation_started`.

---

## E07 Transcript

TranscriptTurn list. Header: Download PDF, Download DOCX.

**E08 Export modal:** format choice, Generating..., then browser download. Prototype: toast "Export is mocked in this wireframe."

**Error:** "Could not build the file. Retry."

**Empty:** "No transcript."
