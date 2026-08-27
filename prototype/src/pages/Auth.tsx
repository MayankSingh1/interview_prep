import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Field, TextInput } from '../components/ui'
import { useStore } from '../store'

export function Welcome() {
  const { signIn } = useStore()
  const nav = useNavigate()
  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-6">
      <div className="max-w-md">
        <p className="text-sm text-ink-3">Interview Coach</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink">
          Prepare for the interview, not just the questions.
        </h1>
        <p className="mt-4 text-ink-2">
          AI-powered interview preparation built for product and design careers.
        </p>
        <Button
          className="mt-10"
          onClick={() => {
            signIn()
            nav('/onboarding/role')
          }}
        >
          Create my profile
        </Button>
        <p className="mt-6 text-sm text-ink-2">
          Already have an account?{' '}
          <Link to="/sign-in" className="underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export function SignIn() {
  const { signIn, onboardingComplete } = useStore()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-6">
      <form
        className="w-full max-w-sm space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          if (!email || !password) {
            setError('Email or password is wrong.')
            return
          }
          signIn()
          nav(onboardingComplete ? '/' : '/onboarding/role')
        }}
      >
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <Field label="Email" error={error}>
          <TextInput value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Password">
          <TextInput
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
        <Link to="/welcome" className="block text-sm underline">
          Create my profile
        </Link>
      </form>
    </div>
  )
}
