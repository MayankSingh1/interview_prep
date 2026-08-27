export type RoleSlug =
  | 'product-designer'
  | 'senior-product-designer'
  | 'lead-product-designer'
  | 'design-system-lead'
  | 'ux-designer'
  | 'design-manager'
  | 'other'

export type Competency =
  | 'Leadership'
  | 'Strategy'
  | 'Product thinking'
  | 'Communication'
  | 'UX craft'
  | 'Stakeholder'
  | 'Executive'
  | 'Design systems'
  | 'Research'

export const COMPETENCIES: Competency[] = [
  'Leadership',
  'Strategy',
  'Product thinking',
  'Communication',
  'UX craft',
  'Stakeholder',
  'Executive',
  'Design systems',
  'Research',
]

export const ROLES: { slug: RoleSlug; label: string }[] = [
  { slug: 'product-designer', label: 'Product Designer' },
  { slug: 'senior-product-designer', label: 'Senior Product Designer' },
  { slug: 'lead-product-designer', label: 'Lead Product Designer' },
  { slug: 'design-system-lead', label: 'Design System Lead' },
  { slug: 'ux-designer', label: 'UX Designer' },
  { slug: 'design-manager', label: 'Design Manager' },
  { slug: 'other', label: 'Other' },
]

export const DOMAINS = ['Fintech', 'Health', 'Consumer', 'B2B SaaS', 'Marketplace', 'Other']

export type Claim = {
  id: string
  competency: Competency
  quote: string
  status: 'unconfirmed' | 'confirmed' | 'rejected'
}

export type JobTarget = {
  id: string
  company: string
  role: string
  jd: string
  interviewDate: string
  stage: string
  readiness: number | null
}

export type DocInput = 'file' | 'url'

export type DocRow = {
  id: string
  kind: string
  title: string
  status: 'missing' | 'ready' | 'failed'
  granted: boolean
  input?: DocInput
}

export function inferDocInput(kind: string, input?: DocInput): DocInput {
  if (input) return input
  if (kind === 'Resume' || kind === 'Design system') return 'file'
  return 'url'
}

export const seedClaims: Claim[] = [
  {
    id: 'c1',
    competency: 'Leadership',
    quote: 'Led design-system adoption across 24 teams.',
    status: 'unconfirmed',
  },
  {
    id: 'c2',
    competency: 'Product thinking',
    quote: 'Improved activation by 40% after rewriting onboarding.',
    status: 'unconfirmed',
  },
  {
    id: 'c3',
    competency: 'Design systems',
    quote: 'Established token governance and a quarterly contribution model.',
    status: 'unconfirmed',
  },
  {
    id: 'c4',
    competency: 'Stakeholder',
    quote: 'Negotiated scope with sales and legal on a 12-week checkout rewrite.',
    status: 'unconfirmed',
  },
]

export const seedTargets: JobTarget[] = [
  {
    id: 'northline',
    company: 'Northline',
    role: 'Lead Product Designer',
    jd: 'We are hiring a Lead Product Designer to own the lending workspace. You will set product strategy with PM and eng, lead a pod of four designers, raise the quality bar, and represent design with directors. Strong systems thinking, stakeholder influence, and a portfolio of 0-to-1 and 1-to-n work required.',
    interviewDate: '2026-09-10',
    stage: 'Portfolio',
    readiness: 74,
  },
  {
    id: 'harbor',
    company: 'Harbor Health',
    role: 'Senior Product Designer',
    jd: 'Senior Product Designer for clinician tools. End-to-end craft, research partnership, measurable outcomes.',
    interviewDate: '2026-09-17',
    stage: 'Onsite',
    readiness: 81,
  },
]

export const seedDocs: DocRow[] = [
  { id: 'resume', kind: 'Resume', title: 'Priya-Raman-resume.pdf', status: 'ready', granted: true, input: 'file' },
  { id: 'portfolio', kind: 'Portfolio', title: 'priyaramandesign.com', status: 'ready', granted: true, input: 'url' },
  { id: 'gds', kind: 'Case study', title: 'https://priyaramandesign.com/gds', status: 'ready', granted: true, input: 'url' },
  { id: 'code360', kind: 'Case study', title: 'https://priyaramandesign.com/code-360', status: 'ready', granted: true, input: 'url' },
  { id: 'ds', kind: 'Design system', title: 'Northline DS docs', status: 'missing', granted: false, input: 'file' },
  { id: 'li', kind: 'LinkedIn', title: 'https://linkedin.com/in/priyaramandesign', status: 'ready', granted: true, input: 'url' },
]

export const questions = [
  {
    id: 'q1',
    competency: 'Product thinking' as Competency,
    prompt:
      'Tell me about a product decision where you had to balance user needs against business constraints.',
  },
  {
    id: 'q2',
    competency: 'Stakeholder' as Competency,
    prompt: 'Tell me about a stakeholder conflict and what you personally changed.',
  },
  {
    id: 'q3',
    competency: 'Leadership' as Competency,
    prompt: 'How have you raised the quality bar across a team that did not report to you?',
  },
]

export const followUp =
  'Can you tell me specifically what you did, not what the team did?'

export const competencyScores: { name: Competency; percent: number }[] = [
  { name: 'Leadership', percent: 61 },
  { name: 'Strategy', percent: 76 },
  { name: 'Product thinking', percent: 84 },
  { name: 'Communication', percent: 82 },
  { name: 'UX craft', percent: 89 },
  { name: 'Stakeholder', percent: 68 },
  { name: 'Executive', percent: 58 },
  { name: 'Design systems', percent: 80 },
  { name: 'Research', percent: 72 },
]

export const roleReadiness = [
  { role: 'Senior Product Designer', percent: 88 },
  { role: 'Lead Product Designer', percent: 74 },
  { role: 'Design System Lead', percent: 91 },
]
