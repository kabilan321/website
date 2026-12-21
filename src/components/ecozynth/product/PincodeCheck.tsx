'use client'

import { MapPin } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { DELIVERY_DAYS, isPincodeServiceable } from '@/demo/config'

/** Adds working days to today, skipping Sundays. */
const addWorkingDays = (days: number) => {
  const date = new Date()
  let added = 0
  while (added < days) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0) added += 1
  }
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

type Result = { ok: true; from: string; to: string } | { ok: false; message: string }

/** Aqua products: check delivery to a pincode and show the expected delivery dates. */
export const PincodeCheck = () => {
  const [pincode, setPincode] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  const check = (event: FormEvent) => {
    event.preventDefault()
    if (!/^\d{6}$/.test(pincode)) {
      setResult({ ok: false, message: 'Enter a 6-digit pincode.' })
      return
    }
    setResult(
      isPincodeServiceable(pincode)
        ? {
            ok: true,
            from: addWorkingDays(DELIVERY_DAYS.standard.min),
            to: addWorkingDays(DELIVERY_DAYS.standard.max),
          }
        : { ok: false, message: 'Sorry, we do not deliver to this pincode yet.' },
    )
  }

  return (
    <form
      className="rounded-[var(--radius-card)] border border-line p-4"
      noValidate
      onSubmit={check}
    >
      <label className="flex items-center gap-2 text-sm font-semibold" htmlFor="pincode-check">
        <MapPin aria-hidden className="size-4 text-brand-green-dark" />
        Check delivery
      </label>
      <div className="mt-2 flex gap-2">
        <input
          autoComplete="postal-code"
          className="min-h-11 w-full min-w-0 rounded-[var(--radius-ui)] border border-line bg-surface px-3 text-base focus:border-brand-green-dark focus:outline-none"
          id="pincode-check"
          inputMode="numeric"
          maxLength={6}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, ''))
            setResult(null)
          }}
          placeholder="Your pincode"
          value={pincode}
        />
        <button
          className="min-h-11 shrink-0 rounded-[var(--radius-ui)] border border-line px-4 text-sm font-semibold hover:bg-surface-hover"
          type="submit"
        >
          Check
        </button>
      </div>
      {result ? (
        <p
          aria-live="polite"
          className={result.ok ? 'mt-2 text-sm text-ink' : 'mt-2 text-sm text-danger'}
        >
          {result.ok ? (
            <>
              Delivery by <strong>{result.from}</strong> – <strong>{result.to}</strong>
            </>
          ) : (
            result.message
          )}
        </p>
      ) : null}
    </form>
  )
}
