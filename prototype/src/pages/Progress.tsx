import { ButtonLink, PageTitle, Score, Bar, Card, Empty } from '../components/ui'
import { competencyScores, roleReadiness } from '../mock'

export function ProgressOverview() {
  return (
    <>
      <PageTitle>Progress</PageTitle>
      <Score value="78%" caption="Overall interview readiness · up 14% since July" />
      <h2 className="mt-10 font-medium">Role readiness</h2>
      <ul className="mt-3 max-w-md space-y-2">
        {roleReadiness.map((r) => (
          <li key={r.role} className="flex justify-between text-sm">
            <span>{r.role}</span>
            <span className="font-mono">{r.percent}%</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/progress/radar" variant="secondary">
          Radar
        </ButtonLink>
        <ButtonLink to="/progress/trends" variant="secondary">
          Trends
        </ButtonLink>
        <ButtonLink to="/progress/weaknesses" variant="secondary">
          Recurring weaknesses
        </ButtonLink>
        <ButtonLink to="/progress/history" variant="secondary">
          History
        </ButtonLink>
      </div>
    </>
  )
}

export function ProgressRadar() {
  return (
    <>
      <PageTitle>Your competency profile</PageTitle>
      <p className="text-sm text-ink-3">Based on the last 4 weeks of sessions.</p>
      <div className="mt-6 max-w-md space-y-3">
        {competencyScores.map((c) => (
          <Bar key={c.name} label={c.name} percent={c.percent} />
        ))}
      </div>
    </>
  )
}

export function ProgressTrends() {
  const rows = [
    { name: 'Leadership', line: '42 — 51 — 61 — 71' },
    { name: 'Strategy', line: '55 — 64 — 70 — 76' },
    { name: 'Communication', line: '68 — 74 — 79 — 82' },
  ]
  return (
    <>
      <PageTitle>Competency progress</PageTitle>
      <ul className="space-y-6">
        {rows.map((r) => (
          <li key={r.name}>
            <p className="font-medium">{r.name}</p>
            <p className="font-mono text-ink-2">{r.line}</p>
            <p className="text-xs text-ink-3">W1 W2 W3 W4</p>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Weaknesses() {
  const items = [
    ['Organizational influence', 6],
    ['Quantifying impact', 4],
    ['Trade-off articulation', 4],
    ['Executive communication', 3],
  ] as const
  return (
    <>
      <PageTitle>Recurring weaknesses</PageTitle>
      <ol className="space-y-4">
        {items.map(([t, n], i) => (
          <li key={t}>
            <p className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, '0')}</p>
            <p className="font-medium">{t}</p>
            <p className="text-sm text-ink-3">Appeared in {n} sessions</p>
          </li>
        ))}
      </ol>
    </>
  )
}

export function ProgressRecommended() {
  return (
    <>
      <PageTitle>Based on your progress</PageTitle>
      <Card className="max-w-md">
        <p className="font-medium">Leadership</p>
        <p>Stakeholder influence · 20 minutes</p>
        <p className="mt-2 text-sm text-ink-3">Why: recurring weakness</p>
        <ButtonLink to="/practice/quick" className="mt-4">
          Practice now
        </ButtonLink>
      </Card>
    </>
  )
}

export function History() {
  return (
    <>
      <PageTitle>Practice history</PageTitle>
      <ul className="divide-y divide-rule border border-rule">
        <li className="flex justify-between px-4 py-3 text-sm">
          10 Sep · Full mock · Northline · 74
        </li>
        <li className="flex justify-between px-4 py-3 text-sm">
          4 Sep · Leadership · 61
        </li>
      </ul>
    </>
  )
}

export function ProgressEmptyHint() {
  return (
    <Empty
      title="Complete a practice session to see readiness."
      body="Scores accumulate after your first completed interview."
      action={<ButtonLink to="/practice">Practice</ButtonLink>}
    />
  )
}
