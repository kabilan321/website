'use client'

import {
  Check,
  CircleHelp,
  Droplets,
  Factory,
  FlaskConical,
  Handshake,
  Home,
  type LucideIcon,
  Menu,
  Pencil,
  Phone,
  RotateCcw,
  SendHorizontal,
  UserRound,
  Wrench,
} from 'lucide-react'
import Link from 'next/link'
import { type FormEvent, useId, useState } from 'react'

import { cn } from '../ui/cn'
import type { ChatInput, ChatOption } from './types'

/** value: what is sent to the bot; label: what shows in the user's bubble. */
export type SendFn = (value: string | string[], label: string) => void

const chip =
  'inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-dark disabled:opacity-50'
const chipIdle = 'border-line bg-surface text-ink hover:border-ink/40 hover:bg-surface-hover'

/** Icons for the main chat choices, matched by option id. */
const OPTION_ICONS: Record<string, LucideIcon> = {
  solar_home: Home,
  solar_business: Factory,
  water: Droplets,
  water_test: FlaskConical,
  service: Wrench,
  dealer: Handshake,
  faq: CircleHelp,
  __human: UserRound,
  callback: Phone,
  confirm: Check,
  __back: Pencil,
  __restart: RotateCcw,
  __menu: Menu,
}

const OptionIcon = ({ id }: { id: string }) => {
  const Icon = OPTION_ICONS[id]
  return Icon ? <Icon aria-hidden className="size-4 shrink-0 text-ink/60" /> : null
}
const field =
  'min-h-11 w-full rounded-full border border-line bg-surface px-4 text-base text-ink placeholder:text-muted focus:border-brand-green-dark focus:outline-none sm:text-sm'

const SendButton = ({ disabled, label = 'Send' }: { disabled?: boolean; label?: string }) => (
  <button
    aria-label={label}
    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-green-dark text-surface hover:bg-brand-green disabled:opacity-50"
    disabled={disabled}
    type="submit"
  >
    <SendHorizontal aria-hidden className="size-5" />
  </button>
)

const Chips = ({
  options,
  onPick,
  disabled,
}: {
  options: ChatOption[]
  onPick: (o: ChatOption) => void
  disabled: boolean
}) => (
  <div className="flex flex-wrap gap-2">
    {options.map((o) => (
      <button
        className={cn(chip, chipIdle)}
        disabled={disabled}
        key={o.id}
        onClick={() => onPick(o)}
        type="button"
      >
        <OptionIcon id={o.id} />
        {o.label}
      </button>
    ))}
  </div>
)

const MultiChips = ({
  options,
  onSend,
  disabled,
}: {
  options: ChatOption[]
  onSend: SendFn
  disabled: boolean
}) => {
  const [picked, setPicked] = useState<string[]>([])
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = picked.includes(o.id)
          return (
            <button
              aria-pressed={on}
              className={cn(chip, on ? 'border-ink bg-ink text-surface' : chipIdle)}
              disabled={disabled}
              key={o.id}
              onClick={() => setPicked((p) => (on ? p.filter((x) => x !== o.id) : [...p, o.id]))}
              type="button"
            >
              {on ? <Check aria-hidden className="size-4" /> : null}
              {o.label}
            </button>
          )
        })}
      </div>
      <button
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-green-dark px-4 text-sm font-semibold text-surface hover:bg-brand-green disabled:opacity-50"
        disabled={disabled || picked.length === 0}
        onClick={() =>
          onSend(
            picked,
            options
              .filter((o) => picked.includes(o.id))
              .map((o) => o.label)
              .join(', '),
          )
        }
        type="button"
      >
        Done{picked.length ? ` (${picked.length})` : ''}
      </button>
    </div>
  )
}

/** One-line text form used by several input types. */
const TextForm = ({
  onSubmit,
  disabled,
  placeholder,
  inputMode,
  maxLength,
  prefix,
  type = 'text',
  autoComplete,
  label,
  validate,
}: {
  onSubmit: (value: string) => void
  disabled: boolean
  placeholder?: string
  inputMode?: 'text' | 'numeric' | 'tel' | 'email'
  maxLength?: number
  prefix?: string
  type?: 'text' | 'tel' | 'email'
  autoComplete?: string
  label: string
  validate?: (value: string) => string | null
}) => {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const id = useId()
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = value.trim()
    if (!v) return
    const problem = validate?.(v) ?? null
    setError(problem)
    if (problem) return
    onSubmit(v)
    setValue('')
  }
  return (
    <form className="space-y-1" noValidate onSubmit={submit}>
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={id}>
          {label}
        </label>
        <div className="relative flex-1">
          {prefix ? (
            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm text-muted">
              {prefix}
            </span>
          ) : null}
          <input
            aria-describedby={error ? `${id}-err` : undefined}
            aria-invalid={error ? true : undefined}
            autoComplete={autoComplete}
            className={cn(field, prefix ? (prefix.length > 2 ? 'pl-14' : 'pl-9') : '')}
            disabled={disabled}
            id={id}
            inputMode={inputMode}
            maxLength={maxLength}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError(null)
            }}
            placeholder={placeholder}
            type={type}
            value={value}
          />
        </div>
        <SendButton disabled={disabled || !value.trim()} />
      </div>
      {error ? (
        <p className="px-4 text-xs text-danger" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}

const DateInput = ({
  input,
  onSend,
  disabled,
}: {
  input: Extract<ChatInput, { type: 'date' }>
  onSend: SendFn
  disabled: boolean
}) => {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const id = useId()
  const pick = () => {
    if (!value) return
    const day = new Date(`${value}T00:00:00Z`).getUTCDay()
    if (input.disabled_weekdays.includes(day))
      return setError('We don’t visit on Sundays. Please pick another day.')
    if (value < input.min || value > input.max)
      return setError('Please pick a date from tomorrow up to 2 months ahead.')
    const label = new Date(`${value}T00:00:00Z`).toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    })
    onSend(value, label)
  }
  return (
    <div className="space-y-2">
      <Chips
        disabled={disabled}
        onPick={(o) => onSend(o.id, o.label)}
        options={input.suggestions}
      />
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor={id}>
          Pick another date
        </label>
        <input
          className={cn(field, 'flex-1')}
          disabled={disabled}
          id={id}
          max={input.max}
          min={input.min}
          onChange={(e) => {
            setValue(e.target.value)
            setError(null)
          }}
          type="date"
          value={value}
        />
        <button
          className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-brand-green-dark px-4 text-sm font-semibold text-surface hover:bg-brand-green disabled:opacity-50"
          disabled={disabled || !value}
          onClick={pick}
          type="button"
        >
          Use date
        </button>
      </div>
      {error ? (
        <p className="px-4 text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const ConsentInput = ({
  input,
  onSend,
  disabled,
}: {
  input: Extract<ChatInput, { type: 'consent' }>
  onSend: SendFn
  disabled: boolean
}) => {
  const [checked, setChecked] = useState(false)
  const id = useId()
  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3 rounded-[var(--radius-ui)] bg-surface-alt p-3">
        <input
          checked={checked}
          className="mt-0.5 size-5 shrink-0 accent-[var(--brand-green-dark)]"
          disabled={disabled}
          id={id}
          onChange={(e) => setChecked(e.target.checked)}
          type="checkbox"
        />
        <label className="text-sm text-ink" htmlFor={id}>
          {input.text}{' '}
          <Link className="text-brand-green-dark underline" href={input.policy_url} target="_blank">
            Privacy policy
          </Link>
        </label>
      </div>
      <button
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-green-dark px-4 text-sm font-semibold text-surface hover:bg-brand-green disabled:opacity-50"
        disabled={disabled || !checked}
        onClick={() => onSend('__agree', 'I agree')}
        type="button"
      >
        I agree, continue
      </button>
    </div>
  )
}

const PHONE = /^[6-9]\d{9}$/

/** The answer area under the messages; changes with the question. */
export const ChatInputArea = ({
  input,
  onSend,
  disabled,
  onRestart,
}: {
  input: ChatInput
  onSend: SendFn
  disabled: boolean
  onRestart: () => void
}) => {
  switch (input.type) {
    case 'options':
      if (input.multi)
        return <MultiChips disabled={disabled} onSend={onSend} options={input.options} />
      return (
        <div className="space-y-2">
          <Chips
            disabled={disabled}
            onPick={(o) => onSend(o.id, o.label)}
            options={input.options}
          />
          {input.allow_text ? (
            <TextForm
              disabled={disabled}
              label="Type your answer"
              onSubmit={(v) => onSend(v, v)}
              placeholder={input.placeholder ?? 'Type your answer'}
            />
          ) : null}
        </div>
      )
    case 'slot':
      return (
        <Chips disabled={disabled} onPick={(o) => onSend(o.id, o.label)} options={input.options} />
      )
    case 'text':
      return (
        <div className="space-y-2">
          {input.skip_label ? (
            <Chips
              disabled={disabled}
              onPick={() => onSend('__skip', input.skip_label ?? 'Skip')}
              options={[{ id: '__skip', label: input.skip_label }]}
            />
          ) : null}
          <TextForm
            disabled={disabled}
            label="Type your answer"
            maxLength={input.max_length}
            onSubmit={(v) => onSend(v, v)}
            placeholder={input.placeholder ?? 'Type your answer'}
            validate={(v) =>
              input.min_length && v.length < input.min_length
                ? input.min_length > 2
                  ? `Please write at least ${input.min_length} characters.`
                  : 'Please type your answer.'
                : null
            }
          />
        </div>
      )
    case 'phone':
      return (
        <TextForm
          autoComplete="tel-national"
          disabled={disabled}
          inputMode="numeric"
          label="Mobile number"
          maxLength={10}
          onSubmit={(v) => onSend(v, `+91 ${v}`)}
          placeholder="10-digit mobile number"
          prefix="+91"
          type="tel"
          validate={(v) =>
            PHONE.test(v.replace(/\D/g, '')) ? null : 'Please enter a valid 10-digit mobile number.'
          }
        />
      )
    case 'email':
      return (
        <div className="space-y-2">
          {input.optional ? (
            <Chips
              disabled={disabled}
              onPick={() => onSend('__skip', 'Skip')}
              options={[{ id: '__skip', label: 'Skip' }]}
            />
          ) : null}
          <TextForm
            autoComplete="email"
            disabled={disabled}
            inputMode="email"
            label="Email"
            onSubmit={(v) => onSend(v, v)}
            placeholder="you@example.com"
            type="email"
          />
        </div>
      )
    case 'pincode':
      return (
        <TextForm
          autoComplete="postal-code"
          disabled={disabled}
          inputMode="numeric"
          label="Pincode"
          maxLength={6}
          onSubmit={(v) => onSend(v, v)}
          placeholder="6-digit pincode"
          validate={(v) =>
            /^[1-9]\d{5}$/.test(v) ? null : 'Please enter a valid 6-digit pincode.'
          }
        />
      )
    case 'number':
      return (
        <TextForm
          disabled={disabled}
          inputMode="numeric"
          label="Amount"
          onSubmit={(v) =>
            onSend(
              v,
              `${input.prefix ?? ''}${Number(v.replace(/[^\d]/g, '')).toLocaleString('en-IN')}`,
            )
          }
          placeholder={input.placeholder}
          prefix={input.prefix}
          validate={(v) => {
            const n = Number(v.replace(/[₹,\s]/g, ''))
            return Number.isFinite(n) && n >= input.min && n <= input.max
              ? null
              : `Please enter a number between ${input.min.toLocaleString('en-IN')} and ${input.max.toLocaleString('en-IN')}.`
          }}
        />
      )
    case 'date':
      return <DateInput disabled={disabled} input={input} onSend={onSend} />
    case 'consent':
      return <ConsentInput disabled={disabled} input={input} onSend={onSend} />
    case 'none':
      return (
        <button
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink hover:bg-surface-hover"
          onClick={onRestart}
          type="button"
        >
          Start a new chat
        </button>
      )
  }
}
