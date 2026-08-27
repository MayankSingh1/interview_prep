# AI interaction model

The AI is not one prompt. Eight engines. This document defines **inputs, outputs, and UI-visible behavior**. Prompt text is a later artifact.

## Engine map

```
CandidateEngine + JobEngine + RoleEngine
        ↓
  QuestionEngine
        ↓
  InterviewEngine
        ↓
  EvaluationEngine
        ↓
  ReadinessEngine
        ↓
  RecommendationEngine
```

## Shared rules

- Hidden rubrics during the live session.
- Max 4 follow-ups per question.
- Score always computed at Complete, all modes.
- Never promote unconfirmed claims to facts.
- JD is interview context, never a portfolio-match score.
- Interview memory: later questions may reference earlier answers and confirmed evidence.
- Video analysis is out of MVP.

---

## Candidate Engine

**Job:** Turn documents into unconfirmed claims and evidence nodes.

**Input:** Candidate, Documents (resume, portfolio, case studies, projects, design system, LinkedIn).

**Output:**

```ts
interface CandidateEngineOutput {
  claims: Claim[];          // status: unconfirmed
  evidenceNodes: EvidenceNode[];
  extractionChecklist: {
    label: "Experience" | "Projects" | "Leadership" | "Metrics" | "Design systems" | "Product decisions";
    done: boolean;
  }[];
}
```

**UI:** O04 stepped checklist. O05 review. Failures per document, not a silent skip.

**Errors:** unreadable file, empty document, timeout. Candidate can continue with partial extraction.

---

## Job Engine

**Job:** Read the JD as interview context.

**Input:** JobTarget.jdText or jd document.

**Output:** JobDescriptionAnalysis (signals + interview areas).

**UI:** I03. No score vs portfolio.

**Errors:** JD too short (< 80 words): "Paste a fuller job description for better interview topics." Allow continue.

---

## Role Engine

**Job:** Seniority and competency weights for a role slug.

**Input:** RoleSlug, yearsExperience.

**Output:**

```ts
interface RoleEngineOutput {
  roleSlug: RoleSlug;
  weights: Record<Competency, number>; // sum 1
  bar: "senior" | "lead" | "manager" | "ic";
  expectations: string[]; // used in evaluation copy
}
```

MVP baked tables, not a freeform model:

- Senior Product Designer: heavier UX craft, product thinking, communication.
- Lead Product Designer: heavier leadership, strategy, stakeholder, executive.
- Design System Lead: heavier design systems, leadership, stakeholder.

---

## Question Engine

**Job:** Build the session question list.

**Input:** InterviewConfig or Quick Practice recommendation, CandidateEngine confirmed claims, JobEngine analysis, RoleEngine weights, recent weak competencies.

**Sources mixed in one session:**

| Source | When |
| --- | --- |
| curated | always at least 1 |
| generated | fill remaining |
| portfolio | if a case study is in AI context |
| jd | if JD present |

**Output:** ordered `QuestionTurn[]` with competency and source. Length from duration:

| Minutes | Questions (approx) |
| --- | --- |
| 15 | 2–3 |
| 30 | 4–5 |
| 45 | 6 |
| 60 | 8 |
| 90 | 10–12 |

Whiteboard sessions: 1 primary prompt + clarifying follow-ups, not 8 unrelated questions.

---

## Interview Engine

**Job:** Run Ask → Listen → Evaluate-lite → Follow-up or Next.

See state machine below. This engine speaks. Evaluation Engine scores after the session; Interview Engine only decides follow-up vs move-on using a **hidden lightweight rubric**.

**Mode contracts**

| Capability | Coach | Interviewer | Hard |
| --- | --- | --- | --- |
| Hints | yes | no | no |
| Explain the question | yes | no | no |
| Help structure | yes | no | no |
| Pause / retry | yes | no | no |
| Immediate feedback | yes (after submit, short) | no | no |
| Interrupt | no | no | yes |
| Challenge assumptions | mild | moderate | sharp |
| Time-box an answer | no | optional at duration | yes |
| Ambiguity injection | no | rare | yes |
| Contradiction challenge | yes, gentle | yes | yes |
| Score at end | yes | yes | yes |

**Follow-up policy**

After each answer:

1. Extract evidence from the answer.
2. Compare to hidden rubric for this question.
3. If strength is `strong` or `adequate` and required dimensions present → NextQuestion.
4. If `thin` or `none` and follow-up count < 4 → FollowUp with `reason`.
5. If 4 follow-ups already → NextQuestion even if still thin. Do not loop.

**Candidate questions:** If the candidate asks a clarifying question, Interview Engine may answer briefly (1–2 sentences) then return the original prompt. In Hard mode, it may refuse detail: "I cannot give you more than that. How would you proceed?"

**Memory:** May say "Earlier you said you led the GDS rollout. How does that apply here?"

**UI-visible interviewer lines** are the only model output shown during L01. Never show scores, rubric names, or evidence depth until evaluation.

---

## Evaluation Engine

**Job:** Score the session after Complete.

**Behavioral questions:** STAR (Situation, Task, Action, Result).

**Design / project / whiteboard:** Context, Problem, Decision, Trade-off, Action, Impact, Reflection.

**Dimensions:** quality, structure, relevance, ownership, reasoning, influence, trade-offs, impact, reflection, evidence depth, seniority.

**Output:** Evaluation object (see object model).

**UI:** E01 is a synthesis + score, not the full report. Detail is progressive (E02–E07).

---

## Readiness Engine

**Job:** Roll session scores into ongoing readiness.

**Output:** overall %, role %, competency history, recurring weaknesses (gap in 3+ sessions).

**UI:** Home, Progress, JobTargetCard.

---

## Recommendation Engine

**Job:** Next best practice.

**Input:** weakest competency, recurring weaknesses, days until interview, last session concerns.

**Output:** 1 primary Recommendation + 2 supporting. Quick Practice uses the primary with no config form.

**UI:** E06, G05, Home recommended action, PR02.

---

## Live interview state machine

```
[*] → Ask
Ask → Listening          candidate starts voice or types
Listening → Evaluating     submit, or silence timeout (8s after speech end), or Hard time-box
Evaluating → FollowUp      evidence weak AND followUps < 4
Evaluating → NextQuestion  evidence strong enough OR followUps == 4
FollowUp → Listening
NextQuestion → Ask         more questions and time remaining
NextQuestion → Complete    no questions remain OR timer hits 0 (via L06)
Listening → Paused         Coach pause only
Paused → Listening
Complete → Evaluation screens
```

Hard interrupt: from Listening, interviewer may inject a line, then remain in Listening.

Time-up: if an answer is in progress, save it, skip remaining questions, Complete.

---

## Engine error UX

| Engine | Failure | UI |
| --- | --- | --- |
| Candidate | extraction fail | O04 error + Retry. Continue with confirmed subset. |
| Job | JD analysis fail | I03 error. Create plan with generic Lead template. |
| Question | generation fail | Use curated fallback. Toast not used; inline "Using the core question set." |
| Interview | model timeout | InterviewerBubble: "Give me a moment." Retry once, then "Continue to next question." |
| Evaluation | scoring fail | E01 with "Scoring delayed." Poll. If fail: "We saved the transcript. Scores will appear when ready." |
| Recommendation | fail | Hide cards, show Practice home CTA. |

---

## Analytics hooks

See [appendix-analytics.md](appendix-analytics.md). Every engine completion emits an event. The north star depends on `readiness_improved` after repeated sessions.
