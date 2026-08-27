import { Link, useSearchParams } from 'react-router-dom'
import { Bar, ButtonLink, Card, Empty, PageTitle, Score } from '../components/ui'
import { competencyScores } from '../mock'
import { useStore } from '../store'

export function Home() {
  const { targets } = useStore()
  const [params] = useSearchParams()
  const empty = params.get('empty') === '1' || targets.length === 0
  const next = targets[0]
  const weakest = competencyScores.reduce((a, b) => (a.percent < b.percent ? a : b))

  if (empty) {
    return (
      <>
        <PageTitle>Home</PageTitle>
        <Empty
          title="Add a job target to get a preparation plan."
          body="The coach uses a role, company, and date to decide what you should practice today."
          action={<ButtonLink to="/interviews/new">Add job target</ButtonLink>}
        />
      </>
    )
  }

  return (
    <>
      <PageTitle kicker="What should I do?">Home</PageTitle>
      <div className="grid gap-8 lg:grid-cols-[1fr_16rem]">
        <div className="space-y-8">
          <Card>
            <p className="text-sm text-ink-3">Upcoming interview</p>
            <h2 className="mt-1 text-xl font-medium">{next.role}</h2>
            <p className="text-ink-2">{next.company}</p>
            <p className="mt-2 text-sm">Interview on {next.interviewDate}</p>
            <ButtonLink to={`/interviews/${next.id}`} variant="secondary" className="mt-4">
              View
            </ButtonLink>
          </Card>
          <section>
            <h2 className="text-lg font-medium">Today's preparation</h2>
            <ul className="mt-3 divide-y divide-rule border border-rule">
              <li className="flex items-center justify-between px-4 py-3">
                <div>
                  <p>Leadership</p>
                  <p className="text-sm text-ink-3">30 min · Why: current score 61%</p>
                </div>
                <Link to="/practice/quick" className="text-sm underline">
                  Start
                </Link>
              </li>
              <li className="flex items-center justify-between px-4 py-3">
                <div>
                  <p>Product strategy</p>
                  <p className="text-sm text-ink-3">20 min · Why: important for this role</p>
                </div>
                <Link to="/practice/configure" className="text-sm underline">
                  Start
                </Link>
              </li>
            </ul>
          </section>
          <Card>
            <p className="text-sm text-ink-3">Recommended action</p>
            <h2 className="mt-1 text-lg font-medium">Stakeholder influence</h2>
            <p className="mt-1 text-sm text-ink-2">20 minutes. Recurring weakness across 3 sessions.</p>
            <ButtonLink to="/practice/quick" className="mt-4">
              Practice now
            </ButtonLink>
          </Card>
        </div>
        <aside className="space-y-8">
          <Score value={`${next.readiness ?? '—'}%`} caption="Lead readiness" />
          <div>
            <p className="text-sm text-ink-3">Weakest competency</p>
            <p className="mt-1 font-medium">
              {weakest.name} · {weakest.percent}%
            </p>
            <p className="text-sm text-ink-3">2 missing evidence nodes</p>
          </div>
          <ButtonLink to="/practice/quick" variant="secondary" className="w-full">
            Quick practice
          </ButtonLink>
          <div>
            <p className="text-sm text-ink-3">Recent sessions</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link to="/evaluation" className="underline">
                  Northline mock · 74
                </Link>
              </li>
              <li>
                <Link to="/evaluation" className="underline">
                  Leadership drill · 61
                </Link>
              </li>
            </ul>
          </div>
          <Bar label="Leadership" percent={61} />
        </aside>
      </div>
    </>
  )
}
