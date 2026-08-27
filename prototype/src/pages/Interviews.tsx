import { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  Button,
  ButtonLink,
  Card,
  Chip,
  Empty,
  Field,
  PageTitle,
  Select,
  TextArea,
  TextInput,
} from '../components/ui'
import { useStore } from '../store'

const tabs = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
  { id: 'targets', label: 'Job targets' },
]

export function InterviewsHub() {
  const { targets } = useStore()
  const [params] = useSearchParams()
  const tab = params.get('tab') ?? 'targets'
  const [emergency, setEmergency] = useState(false)

  return (
    <>
      <PageTitle
        action={
          <div className="flex gap-2">
            <ButtonLink to="/interviews/calendar" variant="secondary">
              Calendar
            </ButtonLink>
            <ButtonLink to="/interviews/new">Add job target</ButtonLink>
          </div>
        }
      >
        Interviews
      </PageTitle>
      <div className="mb-6 flex gap-1 border-b border-rule">
        {tabs.map((t) => (
          <NavLink
            key={t.id}
            to={`/interviews?tab=${t.id}`}
            className={`h-10 px-3 text-sm ${tab === t.id ? 'border-b-2 border-ink font-medium' : 'text-ink-3'}`}
          >
            {t.label}
          </NavLink>
        ))}
      </div>
      {tab === 'upcoming' && (
        <ul className="space-y-3">
          {targets.filter((t) => t.interviewDate).map((t) => (
            <TargetCard key={t.id} id={t.id} />
          ))}
        </ul>
      )}
      {tab === 'active' && (
        <Empty title="No interview in progress." body="Start a practice session from Practice." />
      )}
      {tab === 'completed' && (
        <ul className="divide-y divide-rule border border-rule">
          <li className="flex items-center justify-between px-4 py-3">
            <span>Northline mock · 10 Sep</span>
            <Link to="/evaluation" className="underline">
              Report
            </Link>
          </li>
        </ul>
      )}
      {tab === 'targets' && (
        <div className="space-y-3">
          {targets.length === 0 ? (
            <Empty
              title="Add a job target to get a preparation plan."
              body="Company and role are enough to start."
              action={<ButtonLink to="/interviews/new">Add job target</ButtonLink>}
            />
          ) : (
            targets.map((t) => <TargetCard key={t.id} id={t.id} />)
          )}
        </div>
      )}
      <button className="mt-8 text-sm underline text-ink-3" onClick={() => setEmergency(true)}>
        Simulate interview moved
      </button>
      {emergency ? (
        <div className="fixed inset-0 flex items-center justify-center bg-ink/40 p-4">
          <div className="max-w-md border border-warn bg-paper p-6">
            <p className="font-medium text-warn">Interview moved</p>
            <p className="mt-2">Your interview is now tomorrow. We compressed your preparation plan.</p>
            <ul className="mt-4 text-sm text-ink-2">
              <li>30 min Leadership</li>
              <li>20 min Portfolio</li>
              <li>20 min Strategy</li>
              <li>40 min Full mock</li>
            </ul>
            <div className="mt-6 flex gap-2">
              <ButtonLink to="/interviews/northline/plan">Review plan</ButtonLink>
              <Button variant="secondary" onClick={() => setEmergency(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

function TargetCard({ id }: { id: string }) {
  const { targets } = useStore()
  const t = targets.find((x) => x.id === id)
  if (!t) return null
  return (
    <Card className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-lg font-medium">{t.role}</h2>
        <p className="text-ink-2">{t.company}</p>
        <p className="mt-1 text-sm text-ink-3">
          {t.interviewDate ? `Interview ${t.interviewDate}` : 'No date yet'} · Readiness{' '}
          {t.readiness ?? '—'}%
        </p>
      </div>
      <ButtonLink to={`/interviews/${t.id}`} variant="secondary">
        View
      </ButtonLink>
    </Card>
  )
}

export function NewTarget() {
  const { targets, setTargets } = useStore()
  const nav = useNavigate()
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('Lead Product Designer')
  const [jd, setJd] = useState('')
  const [date, setDate] = useState('')
  const [stage, setStage] = useState('unknown')

  return (
    <>
      <PageTitle>Create job target</PageTitle>
      <form
        className="max-w-lg space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          const id = company.toLowerCase().replace(/\s+/g, '-') || 'target'
          setTargets([
            ...targets,
            { id, company, role, jd, interviewDate: date, stage, readiness: null },
          ])
          nav(jd.trim().length > 80 ? `/interviews/${id}/jd` : `/interviews/${id}`)
        }}
      >
        <Field label="Company">
          <TextInput value={company} onChange={(e) => setCompany(e.target.value)} required />
        </Field>
        <Field label="Target role">
          <TextInput value={role} onChange={(e) => setRole(e.target.value)} required />
        </Field>
        <Field
          label="Job description"
          hint="Optional now. Required before a mock interview."
        >
          <TextArea value={jd} onChange={(e) => setJd(e.target.value)} />
        </Field>
        <Field label="Interview date" hint="Optional">
          <TextInput type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <Field label="Interview stage">
          <Select value={stage} onChange={(e) => setStage(e.target.value)}>
            {['unknown', 'recruiter', 'portfolio', 'designExercise', 'onsite', 'executive'].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </Select>
        </Field>
        <Button type="submit" disabled={!company || !role}>
          Create target
        </Button>
      </form>
    </>
  )
}

export function TargetDetail() {
  const { id } = useParams()
  const { targets } = useStore()
  const t = targets.find((x) => x.id === id)
  if (!t) return <p>Unknown target.</p>
  return (
    <>
      <PageTitle kicker={t.company}>{t.role}</PageTitle>
      <p className="text-ink-2">
        {t.interviewDate || 'No date'} · {t.stage} · Readiness {t.readiness ?? '—'}%
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to={`/interviews/${t.id}/jd`} variant="secondary">
          JD intelligence
        </ButtonLink>
        <ButtonLink to={`/interviews/${t.id}/plan/generate`}>Create preparation plan</ButtonLink>
      </div>
      <h2 className="mt-10 font-medium">Interview history</h2>
      <p className="mt-2 text-sm text-ink-3">Northline mock · 74 · linked from evaluation</p>
    </>
  )
}

export function JdIntel() {
  const { id } = useParams()
  const { targets } = useStore()
  const t = targets.find((x) => x.id === id)
  const signals = [
    ['Strategy', 'High'],
    ['Leadership', 'High'],
    ['Product thinking', 'High'],
    ['Design systems', 'Medium'],
    ['Research', 'Medium'],
  ]
  return (
    <>
      <PageTitle kicker={t?.company}>{t?.role}</PageTitle>
      <p className="text-sm text-accent">JD analyzed</p>
      <h2 className="mt-8 font-medium">Role signals</h2>
      <ul className="mt-3 max-w-sm space-y-2">
        {signals.map(([k, v]) => (
          <li key={k} className="flex justify-between text-sm">
            <span>{k}</span>
            <span className="font-mono">{v}</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-8 font-medium">Potential interview areas</h2>
      <ol className="mt-3 list-decimal pl-5 text-sm">
        <li>Product strategy</li>
        <li>Leadership</li>
        <li>Stakeholder management</li>
        <li>Portfolio</li>
        <li>Product design</li>
        <li>Executive communication</li>
      </ol>
      <ButtonLink to={`/interviews/${id}/plan/generate`} className="mt-8">
        Create preparation plan
      </ButtonLink>
    </>
  )
}

export function PlanGenerate() {
  const { id } = useParams()
  const nav = useNavigate()
  const [budget, setBudget] = useState(60)
  const [nl, setNl] = useState('')
  return (
    <>
      <PageTitle>Prepare for Northline</PageTitle>
      <p className="text-ink-2">Interview 10 Sep · 15 days remaining</p>
      <p className="mt-8 text-sm font-medium">How much time can you prepare?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[30, 60, 120, 240].map((n) => (
          <Chip key={n} active={budget === n} onClick={() => setBudget(n)}>
            {n >= 60 ? `${n / 60} hr` : `${n} min`}
          </Chip>
        ))}
      </div>
      <Field label="Describe your week" hint="Optional natural-language planning">
        <TextArea className="mt-2" value={nl} onChange={(e) => setNl(e.target.value)} />
      </Field>
      <Button className="mt-8" onClick={() => nav(`/interviews/${id}/plan`)}>
        Generate plan
      </Button>
    </>
  )
}

export function PlanView() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const days = params.get('view') === 'days'
  const blocks = useMemo(
    () => [
      { day: 1, title: 'Leadership', min: 30, why: 'Current score 61%' },
      { day: 2, title: 'Portfolio', min: 20, why: '8 high-risk questions' },
      { day: 3, title: 'Product strategy', min: 20, why: 'Important for this role' },
      { day: 15, title: 'Full mock interview', min: 60, why: 'Dress rehearsal' },
    ],
    [],
  )
  return (
    <>
      <PageTitle
        action={
          <ButtonLink to={`/interviews/${id}/plan/edit`} variant="secondary">
            Edit plan
          </ButtonLink>
        }
      >
        Your 15-day preparation plan
      </PageTitle>
      {!days ? (
        <>
          <h2 className="font-medium">Today</h2>
          <ul className="mt-3 divide-y divide-rule border border-rule">
            {blocks.slice(0, 3).map((b) => (
              <li key={b.title} className="px-4 py-3">
                <p>{b.title}</p>
                <p className="text-sm text-ink-3">
                  {b.min} min · Why: {b.why}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2">
            <ButtonLink to="/practice/quick">Start today's plan</ButtonLink>
            <ButtonLink to={`/interviews/${id}/plan?view=days`} variant="secondary">
              See all days
            </ButtonLink>
          </div>
        </>
      ) : (
        <ul className="divide-y divide-rule border border-rule">
          {blocks.map((b) => (
            <li key={b.day} className="px-4 py-3">
              Day {b.day} · {b.title}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export function PlanEdit() {
  const { id } = useParams()
  return (
    <>
      <PageTitle>Edit plan</PageTitle>
      <p className="max-w-prose text-ink-2">
        Reorder, change duration, or rewrite in natural language. Save returns to the generated plan.
      </p>
      <Field label="Rewrite">
        <TextArea defaultValue="Compress into 3 days. Evenings only." />
      </Field>
      <ButtonLink to={`/interviews/${id}/plan`} className="mt-6">
        Save
      </ButtonLink>
    </>
  )
}

export function CalendarPage() {
  return (
    <>
      <PageTitle>Calendar</PageTitle>
      <p className="text-ink-2">August 2026</p>
      <div className="mt-6 grid max-w-xl grid-cols-7 gap-1 text-center text-sm">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => (
          <div key={d} className="text-ink-3">
            {d}
          </div>
        ))}
        {Array.from({ length: 31 }, (_, i) => (
          <div key={i} className={`h-10 border border-rule pt-1 ${i + 1 === 10 ? 'bg-inset' : ''}`}>
            {i + 1}
            {i + 1 === 10 ? <span className="block text-[10px] text-accent">Northline</span> : null}
          </div>
        ))}
      </div>
    </>
  )
}
