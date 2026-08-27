import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Button,
  ButtonLink,
  Chip,
  Field,
  PageTitle,
  Select,
  TextArea,
  TextInput,
} from '../components/ui'
import { COMPETENCIES } from '../mock'
import { useStore } from '../store'

const groups: { title: string; items: { label: string; to: string }[] }[] = [
  {
    title: 'Mock interview',
    items: [
      { label: 'Full mock interview', to: '/practice/configure' },
      { label: 'Custom interview', to: '/practice/custom' },
    ],
  },
  {
    title: 'Portfolio',
    items: [
      { label: 'Portfolio interview', to: '/practice/configure' },
      { label: 'Case study', to: '/practice/configure' },
    ],
  },
  {
    title: 'Product',
    items: [
      { label: 'Product design', to: '/practice/configure' },
      { label: 'Product strategy', to: '/practice/configure' },
      { label: 'Whiteboard', to: '/practice/configure?type=whiteboard' },
    ],
  },
  {
    title: 'Leadership',
    items: [
      { label: 'Leadership', to: '/practice/configure' },
      { label: 'Behavioral', to: '/practice/configure' },
      { label: 'Stakeholder conflict', to: '/practice/configure' },
      { label: 'Executive', to: '/practice/configure' },
    ],
  },
  {
    title: 'Design systems',
    items: [{ label: 'Design system lead', to: '/practice/configure' }],
  },
]

export function PracticeHome() {
  return (
    <>
      <PageTitle kicker="Practice anything">Practice</PageTitle>
      <p className="mb-8 text-ink-2">What do you want to practice?</p>
      <div className="space-y-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-3 text-sm text-ink-3">{g.title}</h2>
            <div className="flex flex-col border border-rule">
              {g.items.map((item) => (
                <ButtonLink
                  key={item.label}
                  to={item.to}
                  variant="ghost"
                  className="h-12 justify-start border-b border-rule last:border-0"
                >
                  {item.label}
                </ButtonLink>
              ))}
            </div>
          </section>
        ))}
        <ButtonLink to="/practice/quick" className="w-full sm:w-auto">
          Quick practice
        </ButtonLink>
      </div>
    </>
  )
}

export function QuickPractice() {
  const [mins, setMins] = useState(30)
  return (
    <>
      <PageTitle>Quick practice</PageTitle>
      <p className="text-ink-2">Based on your recent performance.</p>
      <p className="mt-6">
        Your weakest area: <strong>Leadership — 61%</strong>
      </p>
      <p className="text-ink-2">Recommended: Stakeholder influence</p>
      <p className="mt-8 text-sm font-medium">How much time?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[15, 30, 45, 60].map((n) => (
          <Chip key={n} active={mins === n} onClick={() => setMins(n)}>
            {n} min
          </Chip>
        ))}
      </div>
      <ButtonLink to="/practice/mode" className="mt-8">
        Start
      </ButtonLink>
    </>
  )
}

export function Configure() {
  const { draft, setDraft } = useStore()
  const nav = useNavigate()
  const missing = [
    !draft.role && 'role',
    !draft.company && 'company',
    !draft.jd && 'job description',
    !draft.type && 'type',
    draft.focus.length === 0 && 'focus competencies',
  ].filter(Boolean)

  return (
    <>
      <PageTitle>Configure your interview</PageTitle>
      <div className="max-w-lg space-y-4">
        <Field label="Target role">
          <TextInput value={draft.role} onChange={(e) => setDraft({ role: e.target.value })} />
        </Field>
        <Field label="Company">
          <TextInput value={draft.company} onChange={(e) => setDraft({ company: e.target.value })} />
        </Field>
        <Field label="Job description">
          <TextArea value={draft.jd} onChange={(e) => setDraft({ jd: e.target.value })} />
        </Field>
        <Field label="Interview type">
          <Select value={draft.type} onChange={(e) => setDraft({ type: e.target.value })}>
            {[
              'Full mock interview',
              'Behavioral',
              'Product design',
              'Product strategy',
              'Leadership',
              'Stakeholder conflict',
              'Portfolio',
              'Case study',
              'Design systems',
              'Whiteboard',
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <Field label="Duration">
          <Select
            value={draft.duration}
            onChange={(e) => setDraft({ duration: e.target.value })}
          >
            {['15 min', '30 min', '45 min', '60 min', '90 min'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <Field label="Difficulty">
          <Select
            value={draft.difficulty}
            onChange={(e) => setDraft({ difficulty: e.target.value })}
          >
            {['Easy', 'Medium', 'Hard'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <Field label="Interviewer personality">
          <Select
            value={draft.personality}
            onChange={(e) => setDraft({ personality: e.target.value })}
          >
            {['Warm', 'Neutral', 'Direct and challenging'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Focus competencies</legend>
          <div className="flex flex-wrap gap-2">
            {COMPETENCIES.map((c) => (
              <Chip
                key={c}
                active={draft.focus.includes(c)}
                onClick={() =>
                  setDraft({
                    focus: draft.focus.includes(c)
                      ? draft.focus.filter((x) => x !== c)
                      : [...draft.focus, c],
                  })
                }
              >
                {c}
              </Chip>
            ))}
          </div>
        </fieldset>
        {missing.length ? (
          <p className="text-sm text-danger">Missing: {missing.join(', ')}</p>
        ) : null}
        <Button disabled={missing.length > 0} onClick={() => nav('/practice/context')}>
          Continue
        </Button>
      </div>
    </>
  )
}

export function Context() {
  const { docs, draft, setDraft } = useStore()
  return (
    <>
      <PageTitle>What should the interviewer know?</PageTitle>
      <p className="mb-6 text-ink-2">Use your interview profile. The interviewer can ask from these materials.</p>
      <ul className="max-w-lg divide-y divide-rule border border-rule">
        {docs
          .filter((d) => d.status === 'ready')
          .map((d) => (
            <li key={d.id} className="flex h-12 items-center gap-3 px-4">
              <input
                type="checkbox"
                checked={draft.docs.includes(d.id)}
                onChange={() =>
                  setDraft({
                    docs: draft.docs.includes(d.id)
                      ? draft.docs.filter((x) => x !== d.id)
                      : [...draft.docs, d.id],
                  })
                }
              />
              {d.kind} · {d.title}
            </li>
          ))}
        <li className="flex h-12 items-center gap-3 px-4">
          <input type="checkbox" defaultChecked />
          Northline JD
        </li>
      </ul>
      {draft.docs.length === 0 ? (
        <p className="mt-4 text-sm text-ink-3">
          The interviewer will use general Lead questions only.
        </p>
      ) : null}
      <ButtonLink to="/practice/mode" className="mt-8">
        Continue
      </ButtonLink>
    </>
  )
}

export function ModePicker() {
  const { draft, setDraft } = useStore()
  const modes = [
    {
      id: 'coach' as const,
      title: 'Coach',
      body: 'Hints, structure help, pause, retry, short feedback after you submit. Still scored at the end.',
    },
    {
      id: 'interviewer' as const,
      title: 'Interviewer',
      body: 'Behaves like an actual interviewer. No coaching during the session.',
    },
    {
      id: 'hard' as const,
      title: 'Hard',
      body: 'Interrupts, challenges assumptions, time-boxes answers, and pushes for evidence.',
    },
  ]
  const dest = draft.type === 'Whiteboard' ? '/interview/whiteboard' : '/interview/live'
  return (
    <>
      <PageTitle>Choose a mode</PageTitle>
      <div className="max-w-lg space-y-3">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setDraft({ mode: m.id })}
            className={`w-full border p-4 text-left ${draft.mode === m.id ? 'border-ink' : 'border-rule'}`}
          >
            <p className="font-medium">{m.title}</p>
            <p className="mt-1 text-sm text-ink-2">{m.body}</p>
          </button>
        ))}
      </div>
      <ButtonLink to={dest} className="mt-8">
        Start interview
      </ButtonLink>
    </>
  )
}

export function CustomPractice() {
  return (
    <>
      <PageTitle>Custom practice</PageTitle>
      <p className="mb-6 max-w-prose text-ink-2">
        Mix competencies and duration. Full mock still needs a company and job description on the next screen.
      </p>
      <ButtonLink to="/practice/configure">Continue to configuration</ButtonLink>
    </>
  )
}
