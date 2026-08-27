import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

export function PageTitle({
  kicker,
  children,
  action,
}: {
  kicker?: string
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker ? <p className="mb-1 text-sm text-ink-3">{kicker}</p> : null}
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{children}</h1>
      </div>
      {action}
    </header>
  )
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
}) {
  const styles = {
    primary: 'bg-ink text-paper hover:bg-ink/90',
    secondary: 'border border-rule bg-paper text-ink hover:bg-inset',
    ghost: 'text-ink hover:bg-inset',
    danger: 'bg-danger text-paper hover:bg-danger/90',
  }[variant]
  return (
    <button
      className={`inline-flex h-11 items-center justify-center px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 ${styles} ${className}`}
      {...props}
    />
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}) {
  const styles = {
    primary: 'bg-ink text-paper hover:bg-ink/90',
    secondary: 'border border-rule bg-paper text-ink hover:bg-inset',
    ghost: 'text-ink hover:bg-inset',
  }[variant]
  return (
    <Link
      to={to}
      className={`inline-flex h-11 items-center justify-center px-4 text-sm font-medium ${styles} ${className}`}
    >
      {children}
    </Link>
  )
}

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {hint && !error ? <span className="mt-1 block text-sm text-ink-3">{hint}</span> : null}
      {error ? <span className="mt-1 block text-sm text-danger">{error}</span> : null}
    </label>
  )
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="h-11 w-full border border-rule bg-inset px-3 text-ink placeholder:text-ink-3"
      {...props}
    />
  )
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className="min-h-28 w-full border border-rule bg-inset px-3 py-2 text-ink placeholder:text-ink-3"
      {...props}
    />
  )
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className="h-11 w-full border border-rule bg-inset px-3 text-ink"
      {...props}
    />
  )
}

export function Rule() {
  return <hr className="border-rule" />
}

export function Banner({
  children,
  tone = 'danger',
}: {
  children: ReactNode
  tone?: 'danger' | 'warn'
}) {
  return (
    <div
      className={`border px-3 py-2 text-sm ${tone === 'danger' ? 'border-danger text-danger' : 'border-warn text-warn'}`}
    >
      {children}
    </div>
  )
}

export function Empty({
  title,
  body,
  action,
}: {
  title: string
  body: string
  action?: ReactNode
}) {
  return (
    <div className="border border-dashed border-rule px-6 py-12">
      <h2 className="text-lg font-medium text-ink">{title}</h2>
      <p className="mt-2 max-w-prose text-ink-2">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}

export function Score({ value, caption }: { value: number | string; caption: string }) {
  return (
    <div>
      <p className="font-mono text-4xl font-medium tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-sm text-ink-3">{caption}</p>
    </div>
  )
}

export function Bar({ label, percent }: { label: string; percent: number }) {
  return (
    <div className="grid grid-cols-[9rem_1fr_3rem] items-center gap-3 text-sm">
      <span className="text-ink-2">{label}</span>
      <div className="h-px bg-rule">
        <div className="h-px bg-accent" style={{ width: `${percent}%` }} />
      </div>
      <span className="font-mono text-ink">{percent}</span>
    </div>
  )
}

export function Chip({
  active,
  children,
  onClick,
}: {
  active?: boolean
  children: ReactNode
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-11 px-4 text-sm ${active ? 'bg-ink text-paper' : 'border border-rule text-ink hover:bg-inset'}`}
    >
      {children}
    </button>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`border border-rule p-5 ${className}`}>{children}</div>
}
