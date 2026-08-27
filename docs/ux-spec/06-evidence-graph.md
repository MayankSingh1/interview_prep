# Evidence graph

The application does not only store "Candidate scored 74."

It stores a graph the UI can render and the Interview Engine can query.

## Shape

```
Candidate
├── Claims                    (from documents, unconfirmed until O05)
├── EvidenceNode              (topic under a competency)
│     ├── Demonstrated        (from scored answers)
│     ├── Missing             (expected at this seniority, not shown)
│     └── Contradictions      (answer vs claim, or answer vs earlier answer)
└── Mentions                  (count of times a competency was talked about)
```

## Types

```ts
interface Claim {
  id: string;
  candidateId: string;
  competency: Competency;
  quote: string;
  sourceDocumentId: string;
  status: ClaimStatus;
}

interface EvidenceNode {
  id: string;
  candidateId: string;
  competency: Competency;
  topic: string; // e.g. "Stakeholder conflict", "Governance"
  claimIds: string[];
}

interface DemonstratedEvidence {
  id: string;
  nodeId: string;
  sessionId: string;
  questionId: string;
  strength: EvidenceStrength;
  excerpt: string;
}

interface MissingEvidence {
  id: string;
  nodeId: string;
  expected: string; // "Measurable outcome"
  seniority: "senior" | "lead";
}

interface Contradiction {
  id: string;
  a: { type: "claim" | "answer"; id: string };
  b: { type: "claim" | "answer"; id: string };
  summary: string;
}
```

## Example insight (must be representable)

> You have mentioned leadership 14 times, but only demonstrated strong leadership evidence in 5 answers.

Derived from: `Mentions.leadership = 14` vs `DemonstratedEvidence` where competency is leadership and strength is `strong`.

## UI surfaces

| Surface | What it shows |
| --- | --- |
| O05 / PF03 | Claims. Confirm, edit, remove. |
| EvidenceCard in evaluation | Demonstrated excerpt supporting a score. |
| E04 lead-level evidence | Insufficient / adequate / strong. |
| E05 concerns | Often MissingEvidence + ownership language. |
| Home weakest competency | Lowest CompetencyScore with missing node count. |
| Progress recurring weaknesses | MissingEvidence topics that repeat. |

## Lifecycle

1. Candidate Engine extracts Claims (`unconfirmed`).
2. Candidate confirms / edits / removes (O05).
3. Interview Engine may ask about confirmed claims.
4. Evaluation Engine writes DemonstratedEvidence, MissingEvidence, Contradiction.
5. Readiness Engine reads the graph, not only the last score.

## Rules

- Unconfirmed claims are invisible to Interview Engine.
- Rejected claims are deleted from the graph, not shown as missing.
- Edited claims replace the quote; source document remains.
- Contradictions are shown to the candidate in evaluation, never as a live gotcha label on screen. Hard mode may verbally challenge them.
