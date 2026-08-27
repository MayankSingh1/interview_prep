# Flow 8 — Home

Nav: Home. The job of this screen is **what should I do now**.

---

## H01 Populated

**Regions, top to bottom (desktop: primary column + side column):**

Primary:

1. **Upcoming interview** — JobTargetCard for the soonest dated target. If none dated, the most recently created.
2. **Today's preparation** — today's PlanBlocks with Start.
3. **Recommended action** — RecommendationCard (the one action we want).

Side:

4. **Readiness** — ReadinessScore for that target role.
5. **Weakest competency** — name, %, missing-evidence count.
6. **Quick practice** — 15 min CTA.
7. **Recent sessions** — 3 rows to evaluation.

**Loading:** skeleton those regions.

**Error:** per region retry; do not blank the page.

---

## H02 Empty (no job target)

Upcoming and Today's plan are replaced by EmptyState: "Add a job target to get a preparation plan."

Readiness may still show if sessions exist without a target (Quick Practice). If no sessions: em dash.

Recommended action: "Add job target" as primary.

Query `/?empty=1` in the prototype forces this state.
