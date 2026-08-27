import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Button, Field, Select, TextArea, TextInput } from '../components/ui'
import { DocumentList } from '../components/DocumentList'
import { DOMAINS, ROLES } from '../mock'
import { useStore } from '../store'
import type { RoleSlug } from '../mock'

const steps = ['role', 'experience', 'profile', 'extracting', 'evidence'] as const

export function Onboarding() {
  const { step } = useParams()
  const nav = useNavigate()
  const idx = steps.indexOf(step as (typeof steps)[number])
  if (idx < 0) return <Navigate to="/onboarding/role" replace />

  return (
    <div className="min-h-dvh bg-paper px-6 py-10">
      <div className="mx-auto max-w-lg">
        <p className="text-sm text-ink-3">
          Step {idx + 1} of {steps.length}
        </p>
        <div className="mt-3 h-px bg-rule">
          <div className="h-px bg-ink" style={{ width: `${((idx + 1) / steps.length) * 100}%` }} />
        </div>
        <div className="mt-10">
          {step === 'role' && <RoleStep />}
          {step === 'experience' && <ExperienceStep />}
          {step === 'profile' && <ProfileStep />}
          {step === 'extracting' && <ExtractStep />}
          {step === 'evidence' && <EvidenceStep />}
        </div>
        {idx > 0 ? (
          <button
            className="mt-8 text-sm text-ink-3 underline"
            onClick={() => nav(`/onboarding/${steps[idx - 1]}`)}
          >
            Back
          </button>
        ) : null}
      </div>
    </div>
  )
}

function RoleStep() {
  const { roles, setRoles, otherRole, setOtherRole } = useStore()
  const nav = useNavigate()
  const [err, setErr] = useState('')
  return (
    <>
      <h1 className="text-2xl font-semibold">What role are you targeting?</h1>
      <p className="mt-2 text-ink-2">Select all that apply.</p>
      <ul className="mt-6 divide-y divide-rule border border-rule">
        {ROLES.map((r) => (
          <li key={r.slug}>
            <label className="flex h-12 cursor-pointer items-center gap-3 px-4">
              <input
                type="checkbox"
                checked={roles.includes(r.slug)}
                onChange={() => {
                  setRoles(
                    roles.includes(r.slug)
                      ? roles.filter((x) => x !== r.slug)
                      : [...roles, r.slug],
                  )
                }}
              />
              {r.label}
            </label>
          </li>
        ))}
      </ul>
      {roles.includes('other' as RoleSlug) ? (
        <div className="mt-4">
          <Field label="Name the role" error={err}>
            <TextInput value={otherRole} onChange={(e) => setOtherRole(e.target.value)} />
          </Field>
        </div>
      ) : null}
      <Button
        className="mt-8"
        disabled={roles.length === 0}
        onClick={() => {
          if (roles.includes('other') && !otherRole) {
            setErr('Name the role.')
            return
          }
          nav('/onboarding/experience')
        }}
      >
        Continue
      </Button>
    </>
  )
}

function ExperienceStep() {
  const { years, currentRole, company, domain, setExperience } = useStore()
  const nav = useNavigate()
  return (
    <>
      <h1 className="text-2xl font-semibold">Tell us about your experience</h1>
      <div className="mt-6 space-y-4">
        <Field label="Years of experience">
          <TextInput
            value={years}
            onChange={(e) => setExperience({ years: e.target.value })}
          />
        </Field>
        <Field label="Current role">
          <TextInput
            value={currentRole}
            onChange={(e) => setExperience({ currentRole: e.target.value })}
          />
        </Field>
        <Field label="Current company" hint="Optional">
          <TextInput
            value={company}
            onChange={(e) => setExperience({ company: e.target.value })}
          />
        </Field>
        <Field label="Primary domain">
          <Select value={domain} onChange={(e) => setExperience({ domain: e.target.value })}>
            {DOMAINS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
        </Field>
      </div>
      <Button
        className="mt-8"
        disabled={!years || !currentRole}
        onClick={() => nav('/onboarding/profile')}
      >
        Continue
      </Button>
    </>
  )
}

function ProfileStep() {
  const nav = useNavigate()
  const { setExtractionComplete } = useStore()
  return (
    <>
      <h1 className="text-2xl font-semibold">Build your interview profile</h1>
      <p className="mt-2 text-ink-2">Upload what you want the AI to know. Replace any file or link at any time.</p>
      <div className="mt-6">
        <DocumentList />
      </div>
      <p className="mt-4 text-sm text-ink-3">
        You can add these later. Interviews are weaker without a resume.
      </p>
      <Button
        className="mt-8"
        onClick={() => {
          setExtractionComplete(false)
          nav('/onboarding/extracting')
        }}
      >
        Continue
      </Button>
    </>
  )
}

function ExtractStep() {
  const nav = useNavigate()
  const { extractionComplete, setExtractionComplete } = useStore()
  const items = [
    'Resume',
    'Portfolio',
    'Projects',
    'Experience',
    'Leadership',
    'Metrics',
    'Design systems',
    'Product decisions',
  ]
  const [done, setDone] = useState(extractionComplete ? items.length : 0)

  useEffect(() => {
    if (extractionComplete) return
    const t = setInterval(() => setDone((n) => Math.min(n + 1, items.length)), 280)
    return () => clearInterval(t)
  }, [extractionComplete, items.length])

  useEffect(() => {
    if (extractionComplete) return
    if (done < items.length) return
    const t = setTimeout(() => {
      setExtractionComplete(true)
      nav('/onboarding/evidence')
    }, 450)
    return () => clearTimeout(t)
  }, [done, extractionComplete, items.length, nav, setExtractionComplete])

  const finished = done >= items.length

  return (
    <>
      <h1 className="text-2xl font-semibold">
        {finished ? 'Analysis complete' : 'Analyzing your profile...'}
      </h1>
      <p className="mt-2 text-ink-2">
        {finished ? 'Interview evidence is ready to review.' : 'Finding interview evidence...'}
      </p>
      <ul className="mt-6 space-y-2">
        {items.map((item, i) => (
          <li key={item} className="flex gap-2 text-sm">
            <span className="font-mono text-accent">{i < done ? '✓' : '·'}</span>
            {item}
          </li>
        ))}
      </ul>
      {extractionComplete ? (
        <Button className="mt-8" onClick={() => nav('/onboarding/evidence')}>
          Review profile
        </Button>
      ) : null}
    </>
  )
}

function EvidenceStep() {
  const { claims, setClaims, completeOnboarding } = useStore()
  const nav = useNavigate()
  const [editing, setEditing] = useState<string | null>(null)
  const visible = claims.filter((c) => c.status !== 'rejected')
  return (
    <>
      <h1 className="text-2xl font-semibold">What we found</h1>
      <p className="mt-2 text-ink-2">
        {visible.length} interview-relevant evidence points. Confirm them before they become facts.
      </p>
      <ul className="mt-6 space-y-4">
        {visible.map((c) => (
          <li key={c.id} className="border border-rule p-4">
            <p className="text-xs text-ink-3">{c.competency}</p>
            {editing === c.id ? (
              <TextArea
                className="mt-2"
                value={c.quote}
                onChange={(e) =>
                  setClaims(claims.map((x) => (x.id === c.id ? { ...x, quote: e.target.value } : x)))
                }
              />
            ) : (
              <p className="mt-2">“{c.quote}”</p>
            )}
            <div className="mt-3 flex gap-4 text-sm">
              <button className="underline" onClick={() => setEditing(editing === c.id ? null : c.id)}>
                {editing === c.id ? 'Done' : 'Edit'}
              </button>
              <button
                className="underline text-danger"
                onClick={() =>
                  setClaims(claims.map((x) => (x.id === c.id ? { ...x, status: 'rejected' } : x)))
                }
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <Button
        className="mt-8"
        onClick={() => {
          completeOnboarding()
          nav('/')
        }}
      >
        Confirm profile
      </Button>
    </>
  )
}
