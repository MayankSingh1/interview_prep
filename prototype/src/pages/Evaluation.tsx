import { NavLink, Outlet, useParams } from 'react-router-dom'
import { Bar, Button, ButtonLink, Card, PageTitle, Score } from '../components/ui'
import { competencyScores, questions, roleReadiness } from '../mock'

const tabs = [
  { to: '/evaluation', label: 'Complete', end: true },
  { to: '/evaluation/readiness', label: 'Readiness' },
  { to: '/evaluation/radar', label: 'Radar' },
  { to: '/evaluation/answers/q1', label: 'Answers' },
  { to: '/evaluation/concerns', label: 'Concerns' },
  { to: '/evaluation/recommended', label: 'Next' },
  { to: '/evaluation/transcript', label: 'Transcript' },
]

export function EvaluationLayout() {
  return (
    <>
      <nav className="mb-8 flex flex-wrap gap-1 border-b border-rule">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) =>
              `h-10 px-3 text-sm ${isActive ? 'border-b-2 border-ink font-medium' : 'text-ink-3'}`
            }
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </>
  )
}

export function EvalComplete() {
  return (
    <>
      <PageTitle kicker="Northline · Lead Product Designer">Interview complete</PageTitle>
      <Score value="74 / 100" caption="Lead readiness" />
      <p className="mt-6 max-w-prose text-ink-2">
        You demonstrated strong product execution but inconsistent evidence of organizational
        influence.
      </p>
      <ButtonLink to="/evaluation/readiness" className="mt-8">
        View detailed report
      </ButtonLink>
    </>
  )
}

export function EvalReadiness() {
  return (
    <>
      <PageTitle>Your readiness</PageTitle>
      <Score value="74%" caption="Overall for this session" />
      <ul className="mt-8 max-w-md space-y-2">
        {roleReadiness.map((r) => (
          <li key={r.role} className="flex justify-between text-sm">
            <span>{r.role}</span>
            <span className="font-mono">{r.percent}%</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 max-w-xl space-y-3">
        {competencyScores.map((c) => (
          <Bar key={c.name} label={c.name} percent={c.percent} />
        ))}
      </div>
    </>
  )
}

export function EvalRadar() {
  return (
    <>
      <PageTitle>Competency radar</PageTitle>
      <RadarSvg />
      <p className="mt-6">Your strongest area: UX craft</p>
      <p>Your biggest gap: Leadership</p>
    </>
  )
}

function RadarSvg() {
  const cx = 140
  const cy = 140
  const r = 90
  const n = competencyScores.length
  const pts = competencyScores
    .map((c, i) => {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2
      const rr = (c.percent / 100) * r
      return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`
    })
    .join(' ')
  return (
    <svg viewBox="0 0 280 280" className="h-72 w-72 text-ink" aria-hidden>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" opacity={0.2} />
      <polygon points={pts} fill="none" stroke="#1f6b4a" />
      {competencyScores.map((c, i) => {
        const a = (Math.PI * 2 * i) / n - Math.PI / 2
        return (
          <text
            key={c.name}
            x={cx + Math.cos(a) * (r + 18)}
            y={cy + Math.sin(a) * (r + 18)}
            fontSize="9"
            textAnchor="middle"
          >
            {c.name}
          </text>
        )
      })}
    </svg>
  )
}

export function EvalAnswer() {
  const { qid } = useParams()
  const q = questions.find((x) => x.id === qid) ?? questions[1]
  return (
    <>
      <PageTitle>Answer analysis</PageTitle>
      <p className="max-w-prose text-ink-2">{q.prompt}</p>
      <p className="mt-4 font-mono text-2xl">54 / 100</p>
      <div className="mt-6 max-w-md space-y-3">
        <Bar label="Situation" percent={90} />
        <Bar label="Task" percent={60} />
        <Bar label="Action" percent={50} />
        <Bar label="Result" percent={30} />
      </div>
      <p className="mt-6 text-sm">Evidence depth 5 / 10</p>
      <p className="text-sm text-danger">Lead-level evidence: Insufficient</p>
      <div className="mt-6 flex gap-2">
        <ButtonLink to="/evaluation/answers/q1" variant="secondary">
          Q01
        </ButtonLink>
        <ButtonLink to="/evaluation/answers/q2" variant="secondary">
          Q02
        </ButtonLink>
        <ButtonLink to="/evaluation/answers/q3" variant="secondary">
          Q03
        </ButtonLink>
      </div>
    </>
  )
}

export function EvalConcerns() {
  const items = [
    {
      t: 'Leadership ownership',
      b: 'You frequently described what the team did rather than what you personally influenced.',
    },
    {
      t: 'Impact',
      b: 'Several answers lacked measurable outcomes.',
    },
    {
      t: 'Executive communication',
      b: 'Your answers averaged 2m 47s, with several requiring follow-up to reach the main point.',
    },
  ]
  return (
    <>
      <PageTitle>Interviewer concerns</PageTitle>
      <ol className="max-w-prose space-y-6">
        {items.map((item, i) => (
          <li key={item.t}>
            <p className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, '0')}</p>
            <h2 className="font-medium">{item.t}</h2>
            <p className="mt-1 text-ink-2">{item.b}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

export function EvalRecommended() {
  return (
    <>
      <PageTitle>What to practice next</PageTitle>
      <div className="max-w-lg space-y-3">
        <Card>
          <p className="font-medium">Stakeholder influence</p>
          <p className="text-sm text-ink-3">20 min · 3 sessions below target</p>
        </Card>
        <Card>
          <p className="font-medium">Quantifying impact</p>
          <p className="text-sm text-ink-3">15 min · Result evidence missing</p>
        </Card>
        <Card>
          <p className="font-medium">Executive communication</p>
          <p className="text-sm text-ink-3">20 min · Answers too long</p>
        </Card>
      </div>
      <ButtonLink to="/practice/quick" className="mt-8">
        Start recommended practice
      </ButtonLink>
    </>
  )
}

export function EvalTranscript() {
  return (
    <>
      <PageTitle
        action={
          <Button
            variant="secondary"
            onClick={() => alert('Export is mocked in this wireframe.')}
          >
            Download PDF / DOCX
          </Button>
        }
      >
        Interview transcript
      </PageTitle>
      <ol className="max-w-prose space-y-6 text-sm">
        <li>
          <p className="text-ink-3">Q01</p>
          <p>{questions[0].prompt}</p>
          <p className="mt-2 text-ink-2">Your answer was saved from this session.</p>
        </li>
        <li>
          <p className="text-ink-3">Q02 · Follow-up</p>
          <p>{questions[1].prompt}</p>
        </li>
      </ol>
    </>
  )
}
