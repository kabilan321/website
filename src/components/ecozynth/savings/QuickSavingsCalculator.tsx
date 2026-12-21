'use client'

import { BadgeIndianRupee, CalendarClock, PiggyBank, Sun } from 'lucide-react'
import { useId, useMemo, useState } from 'react'

import type { SolarValues } from '@/demo/config'
import type { TariffConnection } from '@/demo/data/bescom-tariff'
import { formatINR, formatNumber } from '@/demo/format'
import { calculateSavings } from '@/demo/solar-savings'

import { openLeadForm } from '../leads/events'
import { cn } from '../ui/cn'
import { EstimateNote } from '@/components/ecozynth/ui/EstimateNote'

const MIN = 500
const MAX = 30000
const PRESETS = [1500, 3000, 5000, 10000]

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/**
 * Sanctioned load assumed from the bill, so the estimate is not capped by a load the visitor
 * has not entered. The detailed calculator lets them enter the real one.
 */
const assumedLoadKw = (bill: number, connection: TariffConnection) =>
  connection === 'home'
    ? clamp(Math.ceil(bill / 1000), 2, 10)
    : clamp(Math.ceil(bill / 1200), 2, 150)

/**
 * Short solar savings calculator for the home page: one question (the monthly bill), four
 * answers and a button to book a site survey.
 */
export const QuickSavingsCalculator = ({ values }: { values: SolarValues }) => {
  const id = useId()
  const [connection, setConnection] = useState<TariffConnection>('home')
  const [bill, setBill] = useState(3000)
  const isHome = connection === 'home'

  const r = useMemo(
    () =>
      calculateSavings(
        {
          connection,
          mode: 'bill',
          bill: clamp(bill, MIN, MAX),
          units: 0,
          loadKw: assumedLoadKw(bill, connection),
          roofSqft: 0,
          subsidy: isHome,
        },
        values,
      ),
    [connection, bill, isHome, values],
  )

  const results = [
    {
      icon: Sun,
      label: 'Solar system you need',
      value: `${formatNumber(r.systemKw)} kW`,
      note: `About ${formatNumber(r.roofNeededSqft)} sq ft of roof`,
    },
    {
      icon: PiggyBank,
      label: 'You save every month*',
      value: formatINR(r.monthlySaving),
      note: `${formatINR(r.yearlySaving)} a year`,
    },
    isHome
      ? {
          icon: BadgeIndianRupee,
          label: 'Government subsidy',
          value: formatINR(r.subsidyAmount),
          note: 'PM Surya Ghar, paid to your bank',
        }
      : {
          icon: BadgeIndianRupee,
          label: 'Estimated system cost*',
          value: formatINR(r.systemCost),
          note: 'Final price after a site survey',
        },
    {
      icon: CalendarClock,
      label: 'Pays for itself in',
      value:
        r.paybackYears === null
          ? '—'
          : `${formatNumber(Math.round(r.paybackYears * 10) / 10)} years`,
      note: 'Panels last 25 years',
    },
  ]

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-line bg-surface shadow-sm lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Question */}
      <div className="flex flex-col gap-5 p-5 sm:p-7">
        <div
          className="grid grid-cols-2 gap-1 rounded-xl bg-surface-alt p-1"
          role="group"
          aria-label="Connection type"
        >
          {(
            [
              { value: 'home', label: 'Home' },
              { value: 'business', label: 'Shop / business' },
            ] as const
          ).map((option) => (
            <button
              aria-pressed={connection === option.value}
              className={cn(
                'min-h-11 rounded-lg px-3 text-sm font-semibold transition',
                connection === option.value
                  ? 'bg-surface text-brand-green-dark shadow-sm'
                  : 'text-muted hover:text-ink',
              )}
              key={option.value}
              onClick={() => setConnection(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>

        <div>
          <label className="font-semibold" htmlFor={`${id}-bill`}>
            Your average monthly electricity bill
          </label>
          <div className="mt-3 flex items-center rounded-xl border border-line px-4 focus-within:border-brand-green-dark">
            <span className="font-heading text-2xl font-semibold text-muted">₹</span>
            <input
              className="h-14 w-full bg-transparent px-2 font-heading text-2xl font-semibold tabular-nums outline-none"
              id={`${id}-bill`}
              inputMode="numeric"
              onBlur={() => setBill((b) => clamp(b, MIN, MAX))}
              onChange={(e) =>
                setBill(clamp(Number(e.target.value.replace(/\D/g, '')) || 0, 0, MAX))
              }
              type="text"
              value={bill ? formatNumber(bill) : ''}
            />
            <span className="text-sm whitespace-nowrap text-muted">per month</span>
          </div>
          <input
            aria-label="Monthly bill"
            className="mt-3 h-11 w-full accent-brand-green-dark"
            max={MAX}
            min={MIN}
            onChange={(e) => setBill(Number(e.target.value))}
            step={100}
            type="range"
            value={clamp(bill, MIN, MAX)}
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {PRESETS.map((amount) => (
              <button
                aria-pressed={bill === amount}
                className={cn(
                  'min-h-11 rounded-lg border px-3 text-sm font-medium transition-colors lg:min-h-9',
                  bill === amount
                    ? 'border-brand-green-dark bg-brand-green-dark text-surface'
                    : 'border-line hover:border-brand-green-dark/50 hover:bg-brand-green-light',
                )}
                key={amount}
                onClick={() => setBill(amount)}
                type="button"
              >
                {formatINR(amount)}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-muted">
          Based on BESCOM rates for Bengaluru. Your bill drops from about {formatINR(r.now.total)}{' '}
          to {formatINR(Math.max(0, r.after.total))} a month.
        </p>
      </div>

      {/* Answers */}
      <div className="flex flex-col gap-5 bg-brand-green-dark/[0.04] p-5 sm:p-7 lg:border-l lg:border-line">
        <ul aria-live="polite" className="grid grid-cols-2 gap-3">
          {results.map(({ icon: Icon, label, value, note }) => (
            <li className="rounded-xl border border-line bg-surface p-4" key={label}>
              <Icon aria-hidden className="size-5 text-brand-green-dark" />
              <p className="mt-2 text-xs text-muted sm:text-sm">{label}</p>
              <p className="mt-0.5 font-heading text-xl font-semibold tabular-nums sm:text-2xl">
                {value}
              </p>
              <p className="mt-0.5 text-xs text-muted">{note}</p>
            </li>
          ))}
        </ul>
        <EstimateNote />
        <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-green-dark px-6 font-semibold text-surface hover:brightness-110"
            onClick={() => openLeadForm({ kind: 'survey', kw: r.systemKw, bill })}
            type="button"
          >
            Book a free site survey
          </button>
        </div>
      </div>
    </div>
  )
}
