import type { ReactNode } from 'react'
import {
  Bell,
  ChartLine,
  House,
  MagnifyingGlass,
  Target,
  User,
  CalendarBlank,
} from '@phosphor-icons/react'
import { NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../store'
import { Button } from './ui'

const nav = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/practice', label: 'Practice', icon: Target, end: false },
  { to: '/interviews', label: 'Interviews', icon: CalendarBlank, end: false },
  { to: '/progress', label: 'Progress', icon: ChartLine, end: false },
  { to: '/profile', label: 'Profile', icon: User, end: false },
]

export function Shell() {
  const { name, signOut } = useStore()
  const loc = useLocation()
  const hide = loc.pathname.startsWith('/interview')

  if (hide) return <Outlet />

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="flex h-14 items-center justify-between border-b border-rule px-4 lg:px-6">
        <p className="text-sm font-medium tracking-tight">Interview Coach</p>
        <div className="flex items-center gap-1">
          <NavLink
            to="/search"
            className="inline-flex h-11 w-11 items-center justify-center text-ink-2 hover:bg-inset"
            aria-label="Search"
          >
            <MagnifyingGlass size={20} />
          </NavLink>
          <NavLink
            to="/notifications"
            className="inline-flex h-11 w-11 items-center justify-center text-ink-2 hover:bg-inset"
            aria-label="Notifications"
          >
            <Bell size={20} />
          </NavLink>
          <span className="hidden px-3 text-sm text-ink-2 sm:inline">{name}</span>
        </div>
      </header>
      <div className="lg:grid lg:grid-cols-[14rem_1fr]">
        <nav className="hidden border-r border-rule lg:block">
          <ul className="sticky top-14 p-3">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex h-11 items-center gap-3 px-3 text-sm ${isActive ? 'bg-inset font-medium text-ink' : 'text-ink-2 hover:bg-inset/60'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`h-4 w-0.5 ${isActive ? 'bg-accent' : 'bg-transparent'}`} />
                      <item.icon size={18} />
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="px-6 py-4">
            <Button variant="ghost" className="h-9 px-0 text-ink-3" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </nav>
        <main className="px-4 py-8 pb-24 lg:px-10 lg:pb-10">
          <Outlet />
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-rule bg-paper lg:hidden">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] ${isActive ? 'text-ink' : 'text-ink-3'}`
            }
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { signedIn, onboardingComplete } = useStore()
  const loc = useLocation()
  const publicPath =
    loc.pathname === '/welcome' ||
    loc.pathname === '/sign-in' ||
    loc.pathname.startsWith('/onboarding')

  if (!signedIn && !publicPath) return <Navigate to="/welcome" replace />
  if (signedIn && !onboardingComplete && !loc.pathname.startsWith('/onboarding')) {
    return <Navigate to="/onboarding/role" replace />
  }
  return children
}
