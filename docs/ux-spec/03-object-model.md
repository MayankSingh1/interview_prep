# Object model

Engineering contracts for MVP. IDs are opaque strings. Timestamps are ISO-8601.

## Relationships

```
Candidate 1—* Document
Candidate 1—* JobTarget
Candidate 1—* EvidenceNode
Candidate 1—* Claim
Candidate 1—* CompetencyScore   (latest per competency, plus history)

JobTarget 1—0..1 PreparationPlan
JobTarget 1—* PracticeSession
JobTarget 0..1 JobDescriptionAnalysis

PreparationPlan 1—* PlanBlock

PracticeSession 1—* QuestionTurn
PracticeSession 1—1 Evaluation
PracticeSession 1—1 InterviewConfig

QuestionTurn 1—* FollowUp
QuestionTurn 1—1 Answer
QuestionTurn 0..1 QuestionScore

Evaluation 1—* CompetencyScore
Evaluation 1—* InterviewerConcern
Evaluation 1—* Recommendation
Evaluation 1—* TranscriptTurn
```

## Types

```ts
type RoleSlug =
  | "product-designer"
  | "senior-product-designer"
  | "lead-product-designer"
  | "design-system-lead"
  | "ux-designer"
  | "design-manager"
  | "other";

type Competency =
  | "leadership"
  | "strategy"
  | "productThinking"
  | "communication"
  | "uxCraft"
  | "stakeholder"
  | "executive"
  | "designSystems"
  | "research";

type DocumentKind =
  | "resume"
  | "portfolio"
  | "caseStudy"
  | "project"
  | "designSystem"
  | "linkedin";

type InterviewType =
  | "fullMock"
  | "behavioral"
  | "productDesign"
  | "productStrategy"
  | "leadership"
  | "stakeholderConflict"
  | "portfolio"
  | "caseStudy"
  | "designSystems"
  | "whiteboard";

type InterviewMode = "coach" | "interviewer" | "hard";

type Difficulty = "easy" | "medium" | "hard";

type InterviewStage =
  | "recruiter"
  | "portfolio"
  | "designExercise"
  | "onsite"
  | "executive"
  | "unknown";

type ClaimStatus = "unconfirmed" | "confirmed" | "rejected" | "edited";

type EvidenceStrength = "none" | "thin" | "adequate" | "strong";

type SessionStatus =
  | "configured"
  | "inProgress"
  | "paused"
  | "complete"
  | "abandoned";
```

### Candidate

```ts
interface Candidate {
  id: string;
  name: string;
  yearsExperience: number;
  currentRole: string;
  currentCompany: string;
  primaryDomain: string;
  targetRoles: RoleSlug[];
  onboardingComplete: boolean;
  createdAt: string;
}
```

### Document

```ts
interface Document {
  id: string;
  candidateId: string;
  kind: DocumentKind;
  title: string;
  source: "upload" | "url" | "oauth";
  url?: string;
  fileName?: string;
  mimeType?: string;
  status: "uploading" | "ready" | "failed";
  grantedToAi: boolean; // AI context permission
  createdAt: string;
}
```

### JobTarget

```ts
interface JobTarget {
  id: string;
  candidateId: string;
  company: string;
  role: string;
  roleSlug: RoleSlug;
  jdText?: string;
  jdDocumentId?: string;
  interviewDate?: string;
  interviewStage: InterviewStage;
  readinessPercent?: number;
  createdAt: string;
}
```

Job target create: `company` and `role` required. JD, date, and stage optional until mock configuration.

### JobDescriptionAnalysis

```ts
interface RoleSignal {
  competency: Competency;
  weight: "low" | "medium" | "high";
}

interface JobDescriptionAnalysis {
  id: string;
  jobTargetId: string;
  signals: RoleSignal[];
  interviewAreas: string[];
  status: "pending" | "ready" | "failed";
}
```

### InterviewConfig

Mandatory for starting a mock or typed interview:

```ts
interface InterviewConfig {
  jobTargetId: string;
  company: string;
  role: string;
  jdText: string;
  interviewType: InterviewType;
  durationMinutes: 15 | 30 | 45 | 60 | 90;
  difficulty: Difficulty;
  personality: "warm" | "neutral" | "directChallenging";
  focusCompetencies: Competency[]; // min 1
  mode: InterviewMode;
  documentIds: string[]; // AI context
}
```

Quick Practice does **not** use this form. The Recommendation Engine supplies type, duration, and focus.

### PracticeSession

```ts
interface PracticeSession {
  id: string;
  candidateId: string;
  jobTargetId?: string;
  config: InterviewConfig | "quickPractice";
  status: SessionStatus;
  startedAt?: string;
  endedAt?: string;
  remainingSeconds?: number;
}
```

### QuestionTurn

```ts
interface QuestionTurn {
  id: string;
  sessionId: string;
  index: number;
  prompt: string;
  source: "curated" | "generated" | "portfolio" | "jd";
  competency: Competency;
  followUps: FollowUp[];
  answer?: Answer;
  score?: QuestionScore;
}

interface FollowUp {
  id: string;
  prompt: string;
  reason: "thinEvidence" | "missingOwnership" | "missingImpact" | "contradiction" | "ambiguity" | "timebox";
  answer?: Answer;
}

interface Answer {
  id: string;
  text: string;
  audioDurationSeconds?: number;
  fillerCount?: number;
  pauseCount?: number;
  submittedAt: string;
  via: "voice" | "text";
}
```

Max `followUps.length` is 4.

### Evaluation

```ts
interface Evaluation {
  id: string;
  sessionId: string;
  overallScore: number; // 0–100
  synthesis: string; // one or two sentences
  roleReadiness: { role: string; percent: number }[];
  competencies: CompetencyScore[];
  strongestQuestionIds: string[];
  weakestQuestionIds: string[];
  missedOpportunities: string[];
  concerns: InterviewerConcern[];
  recommendations: Recommendation[];
  portfolioGaps: string[];
  resumeGaps: string[];
}

interface CompetencyScore {
  competency: Competency;
  percent: number;
  capturedAt: string;
  sessionId?: string;
}

interface InterviewerConcern {
  id: string;
  title: string;
  body: string;
  competency: Competency;
}

interface Recommendation {
  id: string;
  title: string;
  competency: Competency;
  durationMinutes: number;
  why: string;
  practiceType: InterviewType | "quickPractice";
}

interface QuestionScore {
  questionId: string;
  total: number;
  framework: Record<string, number>; // STAR or design framework keys
  evidenceDepth: number; // 0–10
  seniority: "below" | "at" | "above";
  leadLevelEvidence: "insufficient" | "adequate" | "strong";
}
```

### PreparationPlan

```ts
interface PreparationPlan {
  id: string;
  jobTargetId: string;
  daysRemaining: number;
  dailyBudgetMinutes: number;
  source: "generated" | "custom" | "emergency" | "naturalLanguage";
  blocks: PlanBlock[];
}

interface PlanBlock {
  id: string;
  dayIndex: number;
  title: string;
  competency: Competency | "fullMock";
  minutes: number;
  why: string;
  completed: boolean;
}
```

### TranscriptTurn

```ts
interface TranscriptTurn {
  id: string;
  sessionId: string;
  speaker: "interviewer" | "candidate";
  text: string;
  questionId?: string;
  at: string;
}
```

## Score persistence

Each completed session writes competency points into history. Readiness Engine rolls them into:

- overall readiness (weighted recent sessions)
- role readiness (Role Engine weights)
- recurring weaknesses (same gap in 3+ sessions)

## Validation notes

- Mock start blocked until InterviewConfig is complete.
- Job target create allowed with company + role only.
- Evidence nodes created by Candidate Engine start as `unconfirmed` claims.
- Evaluation is created only when session status becomes `complete`.
