# Analytics appendix

Instrument behavior and improvement, not vanity session counts.

## Activation funnel

| Event | When |
| --- | --- |
| `welcome_viewed` | A01 |
| `profile_create_started` | A01 primary |
| `sign_in_succeeded` | A02 |
| `onboarding_role_completed` | O01 continue |
| `onboarding_experience_completed` | O02 |
| `document_uploaded` | O03 / PF02, props: kind, success |
| `evidence_extraction_completed` | O04 done |
| `evidence_confirmed` | O05 confirm, props: confirmedCount, removedCount |
| `onboarding_completed` | O05 success |

## Preparation

| Event | When |
| --- | --- |
| `job_target_created` | I02 |
| `jd_analysis_completed` | I03 |
| `plan_generated` | P02, props: source, daysRemaining, budgetMinutes |
| `plan_modified` | P04 |
| `emergency_plan_shown` | I07 |
| `quick_practice_started` | PR02 |

## Interview

| Event | When |
| --- | --- |
| `interview_configured` | PR03 valid continue |
| `interview_mode_selected` | PR05, props: mode |
| `interview_started` | L01/L02 mount |
| `answer_submitted` | submit, props: via, durationSeconds, followUpIndex |
| `follow_up_asked` | Interview Engine, props: reason |
| `coach_hint_used` | L05 |
| `interview_completed` | session complete |
| `interview_abandoned` | end confirm or navigate away |
| `time_up` | L06 |

## Learning

| Event | When |
| --- | --- |
| `evaluation_viewed` | E01 |
| `recommendation_started` | E06 / G05 / Home CTA |
| `readiness_recorded` | after evaluation, props: overall, role, competencies |
| `readiness_improved` | overall or target-role % up vs previous completed session |

North star uses `readiness_improved` among candidates with 2+ completed sessions in a trailing period.

## Properties always attached

`candidateId`, `jobTargetId?`, `sessionId?`, `roleSlug?`, `timestamp`.
