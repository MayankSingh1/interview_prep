import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  seedClaims,
  seedDocs,
  seedTargets,
  type Claim,
  type DocRow,
  type JobTarget,
  type RoleSlug,
} from './mock'

export type InterviewDraft = {
  role: string
  company: string
  jd: string
  type: string
  duration: string
  difficulty: string
  personality: string
  focus: string[]
  docs: string[]
  mode: 'coach' | 'interviewer' | 'hard'
}

const defaultDraft: InterviewDraft = {
  role: 'Lead Product Designer',
  company: 'Northline',
  jd: 'Northline — Lead Product Designer',
  type: 'Full mock interview',
  duration: '60 min',
  difficulty: 'Hard',
  personality: 'Direct and challenging',
  focus: ['Leadership', 'Strategy', 'Product thinking'],
  docs: ['resume', 'portfolio', 'gds', 'code360', 'li'],
  mode: 'interviewer',
}

type Store = {
  signedIn: boolean
  onboardingComplete: boolean
  name: string
  years: string
  currentRole: string
  company: string
  domain: string
  roles: RoleSlug[]
  otherRole: string
  claims: Claim[]
  docs: DocRow[]
  targets: JobTarget[]
  uploadError: boolean
  draft: InterviewDraft
  answers: string[]
  followUpsAsked: number
  extractionComplete: boolean
  signIn: () => void
  signOut: () => void
  completeOnboarding: () => void
  resetDemo: () => void
  setRoles: (roles: RoleSlug[]) => void
  setOtherRole: (v: string) => void
  setExperience: (p: Partial<Pick<Store, 'years' | 'currentRole' | 'company' | 'domain'>>) => void
  setDocs: (docs: DocRow[]) => void
  setClaims: (claims: Claim[]) => void
  setTargets: (targets: JobTarget[]) => void
  setUploadError: (v: boolean) => void
  setDraft: (p: Partial<InterviewDraft>) => void
  setAnswers: (answers: string[]) => void
  setFollowUpsAsked: (n: number) => void
  setExtractionComplete: (v: boolean) => void
}

const Ctx = createContext<Store | null>(null)

const KEY = 'interview-coach-wireframe'

function load(): Partial<Store> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Partial<Store>
  } catch {
    return {}
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const saved = load()
  const [signedIn, setSignedIn] = useState(Boolean(saved.signedIn))
  const [onboardingComplete, setOnboardingComplete] = useState(
    Boolean(saved.onboardingComplete),
  )
  const [name] = useState('Priya Raman')
  const [years, setYears] = useState(saved.years ?? '8')
  const [currentRole, setCurrentRole] = useState(saved.currentRole ?? 'UX Designer')
  const [company, setCompany] = useState(saved.company ?? 'Fable')
  const [domain, setDomain] = useState(saved.domain ?? 'Fintech')
  const [roles, setRolesState] = useState<RoleSlug[]>(
    saved.roles ?? ['lead-product-designer', 'design-system-lead'],
  )
  const [otherRole, setOtherRoleState] = useState(saved.otherRole ?? '')
  const [claims, setClaimsState] = useState<Claim[]>(saved.claims ?? seedClaims)
  const [docs, setDocsState] = useState<DocRow[]>(saved.docs ?? seedDocs)
  const [targets, setTargetsState] = useState<JobTarget[]>(saved.targets ?? seedTargets)
  const [uploadError, setUploadError] = useState(false)
  const [draft, setDraftState] = useState<InterviewDraft>(saved.draft ?? defaultDraft)
  const [answers, setAnswersState] = useState<string[]>(saved.answers ?? [])
  const [followUpsAsked, setFollowUpsAskedState] = useState(saved.followUpsAsked ?? 0)
  const [extractionComplete, setExtractionCompleteState] = useState(
    Boolean(saved.extractionComplete),
  )

  const persist = useCallback(
    (patch: Record<string, unknown>) => {
      const next = {
        signedIn,
        onboardingComplete,
        years,
        currentRole,
        company,
        domain,
        roles,
        otherRole,
        claims,
        docs,
        targets,
        draft,
        answers,
        followUpsAsked,
        extractionComplete,
        ...patch,
      }
      localStorage.setItem(KEY, JSON.stringify(next))
    },
    [
      signedIn,
      onboardingComplete,
      years,
      currentRole,
      company,
      domain,
      roles,
      otherRole,
      claims,
      docs,
      targets,
      draft,
      answers,
      followUpsAsked,
      extractionComplete,
    ],
  )

  const value = useMemo<Store>(
    () => ({
      signedIn,
      onboardingComplete,
      name,
      years,
      currentRole,
      company,
      domain,
      roles,
      otherRole,
      claims,
      docs,
      targets,
      uploadError,
      draft,
      answers,
      followUpsAsked,
      extractionComplete,
      signIn: () => {
        setSignedIn(true)
        persist({ signedIn: true })
      },
      signOut: () => {
        setSignedIn(false)
        persist({ signedIn: false })
      },
      completeOnboarding: () => {
        const next = claims.map((x) => ({ ...x, status: 'confirmed' as const }))
        setOnboardingComplete(true)
        setClaimsState(next)
        persist({ onboardingComplete: true, claims: next })
      },
      resetDemo: () => {
        localStorage.removeItem(KEY)
        window.location.href = '/welcome'
      },
      setRoles: (r) => {
        setRolesState(r)
        persist({ roles: r })
      },
      setOtherRole: (v) => {
        setOtherRoleState(v)
        persist({ otherRole: v })
      },
      setExperience: (p) => {
        if (p.years !== undefined) setYears(p.years)
        if (p.currentRole !== undefined) setCurrentRole(p.currentRole)
        if (p.company !== undefined) setCompany(p.company)
        if (p.domain !== undefined) setDomain(p.domain)
        persist(p)
      },
      setDocs: (d) => {
        setDocsState(d)
        persist({ docs: d })
      },
      setClaims: (c) => {
        setClaimsState(c)
        persist({ claims: c })
      },
      setTargets: (t) => {
        setTargetsState(t)
        persist({ targets: t })
      },
      setUploadError,
      setDraft: (p) => {
        setDraftState((d) => {
          const next = { ...d, ...p }
          persist({ draft: next })
          return next
        })
      },
      setAnswers: (a) => {
        setAnswersState(a)
        persist({ answers: a })
      },
      setFollowUpsAsked: (n) => {
        setFollowUpsAskedState(n)
        persist({ followUpsAsked: n })
      },
      setExtractionComplete: (v) => {
        setExtractionCompleteState(v)
        persist({ extractionComplete: v })
      },
    }),
    [
      signedIn,
      onboardingComplete,
      name,
      years,
      currentRole,
      company,
      domain,
      roles,
      otherRole,
      claims,
      docs,
      targets,
      uploadError,
      draft,
      answers,
      followUpsAsked,
      extractionComplete,
      persist,
    ],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('Store missing')
  return ctx
}
