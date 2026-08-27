import { NavLink, Outlet } from 'react-router-dom'
import { DocumentList } from '../components/DocumentList'
import { Button, Field, PageTitle, Select, TextInput } from '../components/ui'
import { ROLES } from '../mock'
import { useStore } from '../store'

const tabs = [
  { to: '/profile', label: 'Profile', end: true },
  { to: '/profile/documents', label: 'Documents' },
  { to: '/profile/evidence', label: 'Evidence' },
  { to: '/profile/roles', label: 'Target roles' },
  { to: '/profile/permissions', label: 'Permissions' },
]

export function ProfileLayout() {
  return (
    <>
      <PageTitle kicker="What the AI knows">Profile</PageTitle>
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

export function ProfileHome() {
  const s = useStore()
  return (
    <div className="max-w-lg space-y-4">
      <Field label="Name">
        <TextInput defaultValue={s.name} />
      </Field>
      <Field label="Years of experience">
        <TextInput
          value={s.years}
          onChange={(e) => s.setExperience({ years: e.target.value })}
        />
      </Field>
      <Field label="Current role">
        <TextInput
          value={s.currentRole}
          onChange={(e) => s.setExperience({ currentRole: e.target.value })}
        />
      </Field>
      <Field label="Company">
        <TextInput value={s.company} onChange={(e) => s.setExperience({ company: e.target.value })} />
      </Field>
      <Field label="Domain">
        <Select value={s.domain} onChange={(e) => s.setExperience({ domain: e.target.value })}>
          {['Fintech', 'Health', 'Consumer', 'B2B SaaS', 'Marketplace', 'Other'].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </Select>
      </Field>
      <Button type="button">Save</Button>
    </div>
  )
}

export function Documents() {
  return <DocumentList />
}

export function Evidence() {
  const { claims } = useStore()
  return (
    <ul className="max-w-lg space-y-4">
      {claims
        .filter((c) => c.status !== 'rejected')
        .map((c) => (
          <li key={c.id} className="border border-rule p-4">
            <p className="text-xs text-ink-3">
              {c.competency} · {c.status}
            </p>
            <p className="mt-2">“{c.quote}”</p>
          </li>
        ))}
    </ul>
  )
}

export function TargetRoles() {
  const { roles, setRoles } = useStore()
  return (
    <ul className="max-w-lg divide-y divide-rule border border-rule">
      {ROLES.map((r) => (
        <li key={r.slug}>
          <label className="flex h-12 items-center gap-3 px-4">
            <input
              type="checkbox"
              checked={roles.includes(r.slug)}
              onChange={() =>
                setRoles(
                  roles.includes(r.slug) ? roles.filter((x) => x !== r.slug) : [...roles, r.slug],
                )
              }
            />
            {r.label}
          </label>
        </li>
      ))}
    </ul>
  )
}

export function Permissions() {
  const { docs, setDocs } = useStore()
  return (
    <>
      <p className="mb-4 max-w-prose text-sm text-ink-2">
        Turning this off means that interview will not ask from this file. Confirmed evidence stays
        unless you remove it.
      </p>
      <ul className="max-w-lg divide-y divide-rule border border-rule">
        {docs.map((d) => (
          <li key={d.id} className="flex h-12 items-center justify-between px-4">
            <span>{d.kind}</span>
            <input
              type="checkbox"
              checked={d.granted}
              onChange={() =>
                setDocs(docs.map((x) => (x.id === d.id ? { ...x, granted: !x.granted } : x)))
              }
            />
          </li>
        ))}
      </ul>
    </>
  )
}
