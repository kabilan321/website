import { CalendarClock, IndianRupee, Leaf, Sun, type LucideIcon } from 'lucide-react'

import type { SolarValues } from '@/demo/config'
import { siteImages } from '@/demo/data/images'
import { formatINR } from '@/demo/format'

import { ResponsiveImage } from './ResponsiveImage'

type Fact = { icon: LucideIcon; label: string; value: string; unit?: string; note: string }

/**
 * "Solar in numbers": a photo and four facts in one card style, one fact per card.
 * Values come from the calculator settings in the admin.
 */
export const SolarFacts = ({ values }: { values: SolarValues }) => {
  const facts: Fact[] = [
    {
      icon: Leaf,
      label: 'Your bill can drop by up to',
      value: '90',
      unit: '%',
      note: 'Extra power you make is credited to your bill (net metering).',
    },
    {
      icon: Sun,
      label: 'Every 1 kW of panels makes about',
      value: String(values.UNITS_PER_KW_PER_MONTH),
      unit: 'units a month',
      note: 'Estimate; it changes with your roof, shade and season.',
    },
    {
      icon: IndianRupee,
      label: 'PM Surya Ghar subsidy for homes',
      value: `Up to ${formatINR(values.SUBSIDY.cap)}`,
      note: 'Credited to your bank account after commissioning.',
    },
    {
      icon: CalendarClock,
      label: 'Solar panels last about',
      value: String(values.LIFETIME_YEARS),
      unit: 'years',
      note: 'Long after the system has paid for itself.',
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
      <div className="relative min-h-56 overflow-hidden rounded-[var(--radius-card)] lg:min-h-0">
        <div className="absolute inset-0">
          <ResponsiveImage image={siteImages.solarPanels} sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {facts.map(({ icon: FactIcon, label, value, unit, note }) => (
          <li
            className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5"
            key={label}
          >
            <span
              aria-hidden
              className="grid size-10 place-items-center rounded-lg bg-brand-green-light text-brand-green-dark"
            >
              <FactIcon className="size-5" />
            </span>
            <p className="mt-4 text-sm text-muted">{label}</p>
            <p className="mt-1 font-heading text-3xl leading-tight font-semibold text-ink">
              {value}
              {unit ? (
                <span className="ml-1.5 text-base font-medium text-muted">{unit}</span>
              ) : null}
            </p>
            <p className="mt-2 text-sm text-muted">{note}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
