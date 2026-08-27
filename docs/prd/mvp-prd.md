# AI Interview Coach for Product & Design Professionals

**Product Specification & MVP PRD**

This is the archived source brief. The designer + engineer handoff is [`../ux-spec/00-readme.md`](../ux-spec/00-readme.md).

---

## 1. Product Architecture

### Product Working Name

**AI Interview Coach for Designers**

We'll keep the final product name open until the MVP is defined.

---

## 2. Information Architecture

```
APP
│
├── HOME
│   ├── Upcoming Interview
│   ├── Today's Preparation
│   ├── Readiness
│   ├── Weakest Competency
│   ├── Quick Practice
│   ├── Recent Sessions
│   └── Recommended Action
│
├── PRACTICE
│   ├── Quick Practice
│   ├── Mock Interview
│   ├── Portfolio / Case Study
│   ├── Product Design
│   ├── Product Strategy
│   ├── Leadership
│   ├── Behavioral
│   ├── Stakeholder / Conflict
│   ├── Design Systems
│   ├── Executive / Director
│   ├── Whiteboard
│   ├── Timed Challenge
│   └── Custom Practice
│
├── INTERVIEWS
│   ├── Upcoming
│   ├── Active
│   ├── Completed
│   ├── Calendar
│   └── Job Targets
│       ├── Job Target Detail
│       ├── JD
│       ├── Preparation Plan
│       └── Interview History
│
├── PROGRESS
│   ├── Overall Readiness
│   ├── Role Readiness
│   ├── Competency Radar
│   ├── Competency Trends
│   ├── Recurring Weaknesses
│   ├── Practice History
│   └── Recommendations
│
└── PROFILE
    ├── Candidate Profile
    ├── Resume
    ├── Portfolio
    ├── Projects
    ├── Case Studies
    ├── Design System
    ├── LinkedIn
    ├── Target Roles
    └── AI Context Permissions
```

---

## 3. Core Object Model

```
Candidate
   │
   ├── Documents
   │    ├── Resume
   │    ├── Portfolio
   │    ├── Case Studies
   │    └── Design System
   │
   └── Job Targets
          │
          ├── Company
          ├── Role
          ├── JD
          ├── Interview Date
          └── Preparation Plan
                    │
                    └── Practice Sessions
                              │
                              ├── Questions
                              ├── Answers
                              ├── Follow-ups
                              ├── Evidence
                              ├── Scores
                              └── Evaluation
```

### Relationship

- 1 Candidate → Many Job Targets
- 1 Job Target → Many Practice Sessions
- 1 Practice Session → Many Questions
- 1 Question → 1+ Follow-ups
- 1 Practice Session → 1 Evaluation

---

## 4. Primary Navigation

Five primary destinations:

- **Home** = What should I do?
- **Practice** = Practice anything.
- **Interviews** = What interviews am I preparing for?
- **Progress** = Am I improving?
- **Profile** = What does the AI know about me?

Desktop: logo, search, notifications, and profile in the top bar. Side nav: Home, Practice, Interviews, Progress, Profile. Content area to the right.

---

## 5. FLOW 1 — Onboarding

### Screen 01 — Welcome

Headline: Prepare for the interview, not just the questions.

Sub: AI-powered interview preparation built for product and design careers.

Primary: Create my profile. Secondary: Already have an account? Sign in.

### Screen 02 — Target Role

What role are you targeting? Select all that apply.

Product Designer, Senior Product Designer, Lead Product Designer, Design System Lead, UX Designer, Design Manager, Other.

Continue.

### Screen 03 — Experience

Years of experience, current role, current company, primary domain. Continue.

### Screen 04 — Build Candidate Profile

Upload what you want the AI to know: Resume, Portfolio, Projects / Case Studies, Design System Documentation, LinkedIn. Continue.

### Screen 05 — AI Evidence Extraction

Analyzing your profile. Finding interview evidence across Experience, Projects, Leadership, Metrics, Design systems, Product decisions. Review profile.

### Screen 06 — Evidence Review

What we found. Interview-relevant evidence points grouped by competency. Edit / Remove per claim. Confirm profile.

**Important UX decision:** The AI never silently turns extracted claims into facts. Candidate confirms them.

---

## 6. FLOW 2 — Add Job Target

### Screen 07 — Job Targets

List of targets with company, days until interview, readiness. Add Job Target.

### Screen 08 — Create Job Target

Company, target role, job description, interview date, interview stage. Create target.

Job-target creation can have fewer requirements than mock interview configuration so users can save a target before all details are known.

### Screen 09 — JD Intelligence

JD analyzed. Role signals (High/Medium/Low). Potential interview areas. Create preparation plan.

**Note:** No portfolio-vs-JD scoring. The JD is used as interview context.

---

## 7. FLOW 3 — Preparation Plan

### Screen 10 — Preparation Planner

Interview date, days remaining. Time budget: 30 min, 1 hr, 2 hr, 4 hr, Custom. Generate plan.

### Screen 11 — Generated Plan

Today's blocks with why. Start today's plan.

### Screen 12 — Plan Detail

Day-by-day list. Day 15: Full Mock Interview.

### Emergency Mode

If the interview moves: compress the plan, show recommended blocks, Review plan.

---

## 8. FLOW 4 — Practice

### Screen 13 — Practice Home

Grouped: Mock Interview, Portfolio, Product, Leadership, Design Systems, Quick Practice.

### Screen 14 — Quick Practice

Based on recent performance. Weakest area. Time chips. No configuration. The AI determines what the candidate needs. Start.

---

## 9. Mock Interview Configuration

### Screen 15 — Configure Interview

Mandatory: target role, company, job description, interview type, duration, difficulty, interviewer personality, focus competencies.

### Screen 16 — AI Context

What should the interviewer know? Checkboxes for resume, portfolio, case studies, LinkedIn, JD. Start interview.

---

## 10. Interviewer Modes

- **Coach:** hints, explain questions, help structure, pause/retry, immediate feedback.
- **Interviewer:** behaves like an actual interviewer. No coaching.
- **Hard / Stress:** interrupt, challenge assumptions, sharper follow-ups, push for evidence, introduce ambiguity, challenge contradictions, time-box answers.

The score remains at the end in all modes.

---

## 11. FLOW 5 — Live Interview

### Standard Interview

Split: AI interviewer question on the left, answer control at the bottom, timer in the header.

Live AI behavior: Question → Answer → Rubric → Evidence extraction → Evidence depth → Strong enough? If yes, move on. If weak, follow up. Max 3–4 follow-ups.

### Whiteboard Mode

AI interviewer left, canvas right. Timer and Submit solution. Evaluate clarification, problem framing, questions, process, prioritization, design, trade-offs, metrics, validation.

---

## 12. FLOW 6 — Interview Evaluation

Don't make the first screen a giant report.

- Screen 17 Interview complete (score + one-line synthesis)
- Screen 18 Readiness (role + competency scores)
- Screen 19 Competency radar
- Screen 20 Answer analysis (framework bars + evidence depth)
- Screen 21 Interviewer concerns
- Screen 22 Recommended practice
- Screen 23 Transcript (PDF / DOCX)

---

## 13. FLOW 7 — Progress

- Screen 24 Progress overview
- Screen 25 Longitudinal radar
- Screen 26 Progress trends
- Screen 27 Recurring weaknesses
- Screen 28 Recommended next practice

---

## 14. MVP Objective

Enable a candidate to: create their professional context → select a target role/job → practice an adaptive AI interview → receive evidence-based evaluation → track improvement → receive targeted next practice.

---

## 15. MVP Goals

Primary: personalized prep, realistic Senior/Lead interviews, rubric evaluation, competency gaps, ongoing readiness score, next-best practice.

Secondary: reduce prep time, prepare from own portfolio, adapt to upcoming interview, evidence-backed feedback.

---

## 16. MVP User Types

Primary: Senior Product Designer, Lead Product Designer, Design System Lead.

Secondary later: UX Designers, UI Designers, Staff Designers, Design Managers.

---

## 17. MVP Functional Requirements

A. Candidate Profile — resume, portfolio, case studies, projects, design-system docs, LinkedIn, evidence extraction, confirmation/editing.

B. Job Targets — multiple targets, company, role, JD, date, stage, JD analysis, topics.

C. Preparation — AI plan, custom plan, emergency plan, date-based planning, NL planning, modification, Quick Practice.

D. Interview Configuration — role, company, JD, type, duration, difficulty, personality, focus competencies. All mandatory for mock config.

E. Interview Modes — Coach, Interviewer, Hard/Stress.

F. Interview Types — Full Mock, Behavioral, Product Design, Product Strategy, Leadership, Stakeholder/Conflict, Portfolio, Case Study, Design Systems, Whiteboard.

G. AI Interview Engine — curated + generated + portfolio + JD questions, dynamic follow-ups (max 3–4), difficulty adaptation, hidden rubrics, memory, evidence-depth, contradiction detection, earlier-answer references, ambiguous challenges, candidate question evaluation.

H. Evaluation Engine — STAR for behavioral. Context → Problem → Decision → Trade-off → Action → Impact → Reflection for design/project. Evaluate quality, structure, relevance, ownership, reasoning, influence, trade-offs, impact, reflection, evidence depth, seniority.

I. Whiteboard — canvas, shapes, text, drawing, user flows, wireframes, notes, timer, AI conversation. Advanced Figma intelligence later.

J. Voice — input, output, transcription, timing. Analyze pace, pauses, fillers, rambling, duration.

K. Video — V1.5, not MVP.

L. Evaluation Report — overall readiness, role readiness, competency scores, radar, strongest/weakest answers, missed opportunities, interviewer concerns, evidence supporting score, recommended practice, questions to practice, portfolio/resume gaps, transcript, PDF, DOCX.

M. Progress — longitudinal readiness, role-specific readiness, competency trends, radar, recurring weaknesses, practice history, recommended next.

---

## 18. Non-Goals for MVP

Do not build: recruiter marketplace, job applications, resume builder, portfolio builder, social network, human interviewer marketplace, company hiring platform, automated job applications, full Figma design analysis, advanced facial/emotion analysis.

The product remains: interview preparation + simulation + evaluation + improvement.

---

## 19. Core AI Architecture

Candidate Engine, Job Engine, Role Engine → Question Engine → Interview Engine → Evaluation Engine → Readiness Engine → Recommendation Engine.

---

## 20. Evidence Graph

Store evidence, claims, demonstrated evidence, missing evidence, and contradictions per competency. Enables: "You've mentioned leadership 14 times, but only demonstrated strong leadership evidence in 5 answers."

---

## 21. MVP Success Metrics

Activation (% who complete Candidate Profile), preparation activation (% who create a Job Target), interview activation (% who complete first practice), sessions per active candidate per week, competency improvement after repeated practice, readiness progression, recommendation effectiveness, interview confidence before vs after.

---

## 22. MVP North Star

% of active candidates who improve their target-role readiness score through repeated practice.

---

## 23. One Sentence

Upload your experience, choose the job you're targeting, practice realistic interviews with an AI that remembers what you've said, get scored against Senior/Lead-level evidence, and receive a personalized plan for what to practice next.

Loop: Know me → Understand my target → Prepare → Simulate → Challenge → Evaluate → Learn → Practice → Improve.
