import { Link } from 'react-router-dom'
import { PageTitle } from '../components/ui'
import { useStore } from '../store'

export function SearchPage() {
  return (
    <>
      <PageTitle>Search</PageTitle>
      <input
        className="h-11 w-full max-w-lg border border-rule bg-inset px-3"
        placeholder="Job targets, sessions, evidence"
        defaultValue=""
      />
      <div className="mt-8 space-y-6 text-sm">
        <section>
          <h2 className="text-ink-3">Job targets</h2>
          <Link to="/interviews/northline" className="mt-2 block underline">
            Northline · Lead Product Designer
          </Link>
        </section>
        <section>
          <h2 className="text-ink-3">Sessions</h2>
          <Link to="/evaluation" className="mt-2 block underline">
            Northline mock · 74
          </Link>
        </section>
        <section>
          <h2 className="text-ink-3">Actions</h2>
          <Link to="/practice/quick" className="mt-2 block underline">
            Start quick practice
          </Link>
        </section>
      </div>
    </>
  )
}

export function NotificationsPage() {
  return (
    <>
      <PageTitle>Notifications</PageTitle>
      <ul className="max-w-lg divide-y divide-rule border border-rule">
        <li className="px-4 py-3">
          <p className="font-medium">Interview moved</p>
          <p className="text-sm text-ink-3">Northline is tomorrow</p>
        </li>
        <li className="px-4 py-3">
          <p className="font-medium">Plan ready</p>
          <p className="text-sm text-ink-3">15-day plan generated</p>
        </li>
        <li className="px-4 py-3">
          <p className="font-medium">Session scored</p>
          <p className="text-sm text-ink-3">Lead readiness 74</p>
        </li>
      </ul>
    </>
  )
}

export function ResetDemo() {
  const { resetDemo } = useStore()
  return (
    <button type="button" onClick={resetDemo} className="text-sm underline">
      Reset demo
    </button>
  )
}
