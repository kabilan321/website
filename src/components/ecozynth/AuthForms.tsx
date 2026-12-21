'use client'

import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'

import { patterns } from '@/demo/validation'
import { loginWithEmail, registerUser } from '@/demo/state/auth'

import type { AuthTab } from './auth/events'
import { inputClasses } from './forms/Fields'
import { Logo } from './Logo'
import { cn } from './ui/cn'

const TABS: { id: AuthTab; label: string }[] = [
  { id: 'login', label: 'Login' },
  { id: 'register', label: 'Register' },
]

type Errors = Partial<Record<string, string>>

const input = cn(inputClasses, 'min-h-12 rounded-lg px-3.5')

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const Field = ({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) => (
  <div>
    <label className="mb-1.5 block text-sm font-semibold text-ink" htmlFor={id}>
      {label} <span className="text-danger">*</span>
    </label>
    {children}
    {error ? (
      <p className="mt-1 text-sm text-danger" id={`${id}-error`}>
        {error}
      </p>
    ) : null}
  </div>
)

const PasswordInput = ({
  id,
  error,
  autoComplete,
}: {
  id: string
  error?: string
  autoComplete: string
}) => {
  const [shown, setShown] = useState(false)
  return (
    <div className="relative">
      <input
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
        autoComplete={autoComplete}
        className={cn(input, 'pr-12')}
        id={id}
        name="password"
        placeholder="Enter your password"
        type={shown ? 'text' : 'password'}
      />
      <button
        aria-label={shown ? 'Hide password' : 'Show password'}
        aria-pressed={shown}
        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink"
        onClick={() => setShown((s) => !s)}
        type="button"
      >
        {shown ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
      </button>
    </div>
  )
}

const SubmitButton = ({ children }: { children: ReactNode }) => (
  <button
    className="min-h-12 w-full rounded-xl bg-brand-green-dark font-semibold text-surface transition-colors hover:bg-brand-green-dark/90"
    type="submit"
  >
    {children}
  </button>
)

/** Reads a text field from a submitted form. */
const valueOf = (form: HTMLFormElement, name: string): string => {
  const value = new FormData(form).get(name)
  return typeof value === 'string' ? value.trim() : ''
}

/** Moves focus to the first field with an error. */
const focusFirstError = (form: HTMLFormElement, errors: Errors) => {
  const first = Object.keys(errors)[0]
  if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
}

/* ------------------------------------------------------------------ */
/* Login and register panels                                           */
/* ------------------------------------------------------------------ */

const LoginPanel = ({ onSwitch }: { onSwitch: () => void }) => {
  const id = useId()
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [forgot, setForgot] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const email = valueOf(form, 'email')
    const password = valueOf(form, 'password')
    const next: Errors = {}
    if (!patterns.email.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Enter your password (at least 6 characters).'
    setErrors(next)
    if (Object.keys(next).length) return focusFirstError(form, next)
    loginWithEmail(email)
    router.push('/account')
  }

  return (
    <form className="flex h-full flex-col" noValidate onSubmit={onSubmit}>
      <h2 className="text-2xl font-semibold">Welcome back</h2>
      <p className="mt-1 text-sm text-muted">
        Log in to see your orders, warranty and service requests.
      </p>

      <div className="mt-5 space-y-4">
        <Field error={errors.email} id={`${id}-email`} label="Email">
          <input
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            aria-invalid={errors.email ? true : undefined}
            autoComplete="email"
            className={input}
            id={`${id}-email`}
            inputMode="email"
            name="email"
            placeholder="Enter your email"
            type="email"
          />
        </Field>
        <Field error={errors.password} id={`${id}-password`} label="Password">
          <PasswordInput
            autoComplete="current-password"
            error={errors.password}
            id={`${id}-password`}
          />
        </Field>
        <div className="flex items-center justify-between gap-3">
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              className="size-4 accent-[var(--brand-green-dark)]"
              defaultChecked
              name="remember"
              type="checkbox"
            />
            Remember me
          </label>
          <button
            aria-expanded={forgot}
            className="min-h-11 text-sm font-semibold text-brand-green-dark hover:underline"
            onClick={() => setForgot((f) => !f)}
            type="button"
          >
            Forgot password?
          </button>
        </div>
        {forgot ? (
          <p className="rounded-lg bg-surface-alt px-3 py-2 text-sm text-muted" role="status">
            Password reset by email is coming soon. Until then, please{' '}
            <Link className="font-semibold text-brand-green-dark underline" href="/contact">
              contact us
            </Link>
            .
          </p>
        ) : null}
      </div>

      <div className="mt-auto pt-6">
        <SubmitButton>Log in</SubmitButton>
        <p className="mt-4 text-center text-sm text-muted">
          Don&apos;t have an account?{' '}
          <button
            className="min-h-11 font-semibold text-brand-green-dark hover:underline"
            onClick={onSwitch}
            type="button"
          >
            Register
          </button>
        </p>
      </div>
    </form>
  )
}

const RegisterPanel = ({ onSwitch }: { onSwitch: () => void }) => {
  const id = useId()
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const name = valueOf(form, 'name')
    const phone = valueOf(form, 'phone').replace(/\D/g, '')
    const email = valueOf(form, 'email')
    const password = valueOf(form, 'password')
    const terms = new FormData(form).get('terms') === 'on'
    const next: Errors = {}
    if (name.length < 2) next.name = 'Enter your full name.'
    if (!patterns.mobile.test(phone)) next.phone = 'Enter a 10-digit mobile number.'
    if (!patterns.email.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Use at least 6 characters.'
    if (!terms) next.terms = 'Please accept the terms to continue.'
    setErrors(next)
    if (Object.keys(next).length) return focusFirstError(form, next)
    registerUser({ name, phone, email })
    router.push('/account')
  }

  const described = (key: string) => (errors[key] ? `${id}-${key}-error` : undefined)

  return (
    <form className="flex h-full flex-col" noValidate onSubmit={onSubmit}>
      <h2 className="text-2xl font-semibold">Create an account</h2>
      <p className="mt-1 text-sm text-muted">
        Track your orders, warranty and service requests in one place.
      </p>

      <div className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field error={errors.name} id={`${id}-name`} label="Full name">
            <input
              aria-describedby={described('name')}
              aria-invalid={errors.name ? true : undefined}
              autoComplete="name"
              className={input}
              id={`${id}-name`}
              name="name"
              placeholder="Your name"
              type="text"
            />
          </Field>
          <Field error={errors.phone} id={`${id}-phone`} label="Mobile number">
            <div className="flex">
              <span className="flex items-center rounded-l-lg border border-r-0 border-line bg-surface-alt px-3 text-muted">
                +91
              </span>
              <input
                aria-describedby={described('phone')}
                aria-invalid={errors.phone ? true : undefined}
                autoComplete="tel-national"
                className={cn(input, 'rounded-l-none')}
                id={`${id}-phone`}
                inputMode="numeric"
                maxLength={10}
                name="phone"
                placeholder="10-digit number"
                type="tel"
              />
            </div>
          </Field>
        </div>
        <Field error={errors.email} id={`${id}-email`} label="Email">
          <input
            aria-describedby={described('email')}
            aria-invalid={errors.email ? true : undefined}
            autoComplete="email"
            className={input}
            id={`${id}-email`}
            inputMode="email"
            name="email"
            placeholder="Enter your email"
            type="email"
          />
        </Field>
        <Field error={errors.password} id={`${id}-password`} label="Password">
          <PasswordInput
            autoComplete="new-password"
            error={errors.password}
            id={`${id}-password`}
          />
        </Field>
        <div>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              aria-describedby={described('terms')}
              aria-invalid={errors.terms ? true : undefined}
              className="size-4 shrink-0 accent-[var(--brand-green-dark)]"
              name="terms"
              type="checkbox"
            />
            <span>
              I accept the{' '}
              <Link
                className="font-semibold text-brand-green-dark underline"
                href="/policies/terms-and-conditions"
              >
                terms
              </Link>{' '}
              and{' '}
              <Link
                className="font-semibold text-brand-green-dark underline"
                href="/policies/privacy-policy"
              >
                privacy policy
              </Link>
            </span>
          </label>
          {errors.terms ? (
            <p className="text-sm text-danger" id={`${id}-terms-error`}>
              {errors.terms}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-auto pt-6">
        <SubmitButton>Create account</SubmitButton>
        <p className="mt-4 text-center text-sm text-muted">
          Already have an account?{' '}
          <button
            className="min-h-11 font-semibold text-brand-green-dark hover:underline"
            onClick={onSwitch}
            type="button"
          >
            Log in
          </button>
        </p>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Tabs                                                                */
/* ------------------------------------------------------------------ */

/**
 * Login / Register with tabs: email and password only (no OTP, no social login).
 * Only the selected panel is shown, so the card is as tall as its own form (no empty gap).
 * Still demo: any valid details work. Email verification (Resend) comes later.
 * `framed` shows it as a card for the /login and /register pages; the popup uses it without the card.
 */
export const AuthForms = ({
  initialTab = 'login',
  framed = true,
}: {
  initialTab?: AuthTab
  framed?: boolean
}) => {
  const [tab, setTab] = useState<AuthTab>(initialTab)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = tab === 'login' ? 1 : 0
    setTab(TABS[next].id)
    buttons.current[next]?.focus()
  }

  const content = (
    <>
      <div className="mb-5 flex justify-center">
        <Logo size="lg" />
      </div>
      <div
        aria-label="Login or register"
        className="grid grid-cols-2 rounded-xl bg-surface-alt p-1"
        onKeyDown={onKeyDown}
        role="tablist"
      >
        {TABS.map((t, i) => {
          const selected = tab === t.id
          return (
            <button
              aria-controls={`${id}-panel-${t.id}`}
              aria-selected={selected}
              className={cn(
                'min-h-11 rounded-lg font-semibold transition-colors',
                selected
                  ? 'bg-surface text-brand-green-dark shadow-sm'
                  : 'text-muted hover:text-ink',
              )}
              id={`${id}-tab-${t.id}`}
              key={t.id}
              onClick={() => setTab(t.id)}
              ref={(el) => {
                buttons.current[i] = el
              }}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div className="mt-6">
        {TABS.map((t) => {
          const selected = tab === t.id
          const switchTab = () => setTab(t.id === 'login' ? 'register' : 'login')
          return (
            <div
              aria-labelledby={`${id}-tab-${t.id}`}
              className={cn(!selected && 'hidden')}
              id={`${id}-panel-${t.id}`}
              inert={!selected}
              key={t.id}
              role="tabpanel"
            >
              {t.id === 'login' ? (
                <LoginPanel onSwitch={switchTab} />
              ) : (
                <RegisterPanel onSwitch={switchTab} />
              )}
            </div>
          )
        })}
      </div>
    </>
  )

  return framed ? (
    <div className="mx-auto w-full max-w-[30rem] rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
      {content}
    </div>
  ) : (
    content
  )
}
