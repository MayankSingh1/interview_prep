# UX spec index

Handoff for product designers and engineers building the MVP of **AI Interview Coach for Designers**.

Source PRD: [`../prd/mvp-prd.md`](../prd/mvp-prd.md)

Fidelity: structural wireframes. Real copy, real states, real AI contracts. No brand identity yet.

## How to use this spec

1. Read [principles](01-principles.md) and [IA / navigation](02-ia-navigation.md).
2. Engineers also read [object model](03-object-model.md), [AI interaction model](05-ai-interaction-model.md), and [evidence graph](06-evidence-graph.md).
3. Designers also read [component inventory](04-component-inventory.md) and [global states](08-global-states.md).
4. Then implement screens from [`screens/`](screens/).

Clickable prototype: [`../../prototype/`](../../prototype/)

Figma wireframes: [Interview Coach MVP Wireframes](https://www.figma.com/design/PYacd8AfbVqthOBkfJFEIS)

## Product loop

Know me → Understand my target → Prepare → Simulate → Challenge → Evaluate → Learn → Practice → Improve.

North star: **% of active candidates who improve their target-role readiness score through repeated practice.**

## Signature

Evidence is first-class UI. Scores are summaries. The product shows **claims**, **demonstrated evidence**, **missing evidence**, and **contradictions**. The AI never silently turns extracted claims into facts.

## Document map

| File | Audience |
| --- | --- |
| [01-principles.md](01-principles.md) | Both |
| [02-ia-navigation.md](02-ia-navigation.md) | Both |
| [03-object-model.md](03-object-model.md) | Engineering |
| [04-component-inventory.md](04-component-inventory.md) | Both |
| [05-ai-interaction-model.md](05-ai-interaction-model.md) | Engineering |
| [06-evidence-graph.md](06-evidence-graph.md) | Both |
| [07-voice-and-whiteboard.md](07-voice-and-whiteboard.md) | Both |
| [08-global-states.md](08-global-states.md) | Both |
| [screens/](screens/) | Both |
| [appendix-analytics.md](appendix-analytics.md) | Engineering |
| [figma.md](figma.md) | Both |

## Screen catalog

| ID | Screen | Route | Flow file |
| --- | --- | --- | --- |
| A01 | Welcome | `/welcome` | [flow-0-auth.md](screens/flow-0-auth.md) |
| A02 | Sign in | `/sign-in` | [flow-0-auth.md](screens/flow-0-auth.md) |
| O01 | Target role | `/onboarding/role` | [flow-1-onboarding.md](screens/flow-1-onboarding.md) |
| O02 | Experience | `/onboarding/experience` | [flow-1-onboarding.md](screens/flow-1-onboarding.md) |
| O03 | Build profile | `/onboarding/profile` | [flow-1-onboarding.md](screens/flow-1-onboarding.md) |
| O04 | Evidence extraction | `/onboarding/extracting` | [flow-1-onboarding.md](screens/flow-1-onboarding.md) |
| O05 | Evidence review | `/onboarding/evidence` | [flow-1-onboarding.md](screens/flow-1-onboarding.md) |
| SH01 | Desktop chrome | (shell) | [flow-shell.md](screens/flow-shell.md) |
| SH02 | Mobile chrome | (shell) | [flow-shell.md](screens/flow-shell.md) |
| SH03 | Search | `/search` | [flow-shell.md](screens/flow-shell.md) |
| SH04 | Notifications | `/notifications` | [flow-shell.md](screens/flow-shell.md) |
| H01 | Home populated | `/` | [flow-8-home.md](screens/flow-8-home.md) |
| H02 | Home empty | `/?empty=1` | [flow-8-home.md](screens/flow-8-home.md) |
| I01 | Job targets | `/interviews` | [flow-2-job-target.md](screens/flow-2-job-target.md) |
| I02 | Create job target | `/interviews/new` | [flow-2-job-target.md](screens/flow-2-job-target.md) |
| I03 | JD intelligence | `/interviews/:id/jd` | [flow-2-job-target.md](screens/flow-2-job-target.md) |
| I04 | Job target detail | `/interviews/:id` | [flow-10-interviews-hub.md](screens/flow-10-interviews-hub.md) |
| I05 | Interviews hub | `/interviews?tab=` | [flow-10-interviews-hub.md](screens/flow-10-interviews-hub.md) |
| I06 | Calendar | `/interviews/calendar` | [flow-10-interviews-hub.md](screens/flow-10-interviews-hub.md) |
| I07 | Emergency plan | overlay | [flow-3-preparation.md](screens/flow-3-preparation.md) |
| P01 | Time budget | `/interviews/:id/plan/generate` | [flow-3-preparation.md](screens/flow-3-preparation.md) |
| P02 | Generated plan | `/interviews/:id/plan` | [flow-3-preparation.md](screens/flow-3-preparation.md) |
| P03 | Plan detail | `/interviews/:id/plan?view=days` | [flow-3-preparation.md](screens/flow-3-preparation.md) |
| P04 | Plan modify | `/interviews/:id/plan/edit` | [flow-3-preparation.md](screens/flow-3-preparation.md) |
| PR01 | Practice home | `/practice` | [flow-4-practice.md](screens/flow-4-practice.md) |
| PR02 | Quick practice | `/practice/quick` | [flow-4-practice.md](screens/flow-4-practice.md) |
| PR03 | Configure interview | `/practice/configure` | [flow-4-practice.md](screens/flow-4-practice.md) |
| PR04 | AI context | `/practice/context` | [flow-4-practice.md](screens/flow-4-practice.md) |
| PR05 | Mode picker | `/practice/mode` | [flow-4-practice.md](screens/flow-4-practice.md) |
| PR06 | Custom practice | `/practice/custom` | [flow-4-practice.md](screens/flow-4-practice.md) |
| L01 | Standard interview | `/interview/live` | [flow-5-live-interview.md](screens/flow-5-live-interview.md) |
| L02 | Whiteboard interview | `/interview/whiteboard` | [flow-5-live-interview.md](screens/flow-5-live-interview.md) |
| L03 | Voice answering | state of L01 | [flow-5-live-interview.md](screens/flow-5-live-interview.md) |
| L04 | Follow-up | state of L01 | [flow-5-live-interview.md](screens/flow-5-live-interview.md) |
| L05 | Coach pause / hint | state of L01 | [flow-5-live-interview.md](screens/flow-5-live-interview.md) |
| L06 | Time up | `/interview/time-up` | [flow-5-live-interview.md](screens/flow-5-live-interview.md) |
| E01 | Interview complete | `/evaluation` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E02 | Readiness | `/evaluation/readiness` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E03 | Radar | `/evaluation/radar` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E04 | Answer analysis | `/evaluation/answers/:qid` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E05 | Interviewer concerns | `/evaluation/concerns` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E06 | Recommended practice | `/evaluation/recommended` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E07 | Transcript | `/evaluation/transcript` | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| E08 | Export | modal on E07 | [flow-6-evaluation.md](screens/flow-6-evaluation.md) |
| G01 | Progress overview | `/progress` | [flow-7-progress.md](screens/flow-7-progress.md) |
| G02 | Longitudinal radar | `/progress/radar` | [flow-7-progress.md](screens/flow-7-progress.md) |
| G03 | Trends | `/progress/trends` | [flow-7-progress.md](screens/flow-7-progress.md) |
| G04 | Recurring weaknesses | `/progress/weaknesses` | [flow-7-progress.md](screens/flow-7-progress.md) |
| G05 | Recommended next | `/progress/recommended` | [flow-7-progress.md](screens/flow-7-progress.md) |
| G06 | Practice history | `/progress/history` | [flow-7-progress.md](screens/flow-7-progress.md) |
| PF01 | Candidate profile | `/profile` | [flow-9-profile.md](screens/flow-9-profile.md) |
| PF02 | Documents | `/profile/documents` | [flow-9-profile.md](screens/flow-9-profile.md) |
| PF03 | Evidence review | `/profile/evidence` | [flow-9-profile.md](screens/flow-9-profile.md) |
| PF04 | Target roles | `/profile/roles` | [flow-9-profile.md](screens/flow-9-profile.md) |
| PF05 | AI context permissions | `/profile/permissions` | [flow-9-profile.md](screens/flow-9-profile.md) |

## Out of this handoff

Visual identity, backend, prompt engineering, real STT/TTS, LinkedIn OAuth, PDF/DOCX generation internals, video analysis.
