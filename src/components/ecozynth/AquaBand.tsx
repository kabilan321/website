import { ArrowRight, Droplets, ShowerHead, WashingMachine, type LucideIcon } from 'lucide-react'
import Link from 'next/link'

import { buttonClasses } from './ui/Button'
import { Eyebrow } from './ui/Eyebrow'

type Problem = { icon: LucideIcon; title: string; fix: string; href: string }

const problems: Problem[] = [
  {
    icon: Droplets,
    title: 'White marks on taps and tiles',
    fix: 'Water softeners',
    href: '/aqua?category=automatic-water-softener',
  },
  {
    icon: ShowerHead,
    title: 'Dry hair and skin after bathing',
    fix: 'Shower filters',
    href: '/aqua?category=shower-head-filter',
  },
  {
    icon: WashingMachine,
    title: 'Scale in geysers and machines',
    fix: 'Whole-house conditioners',
    href: '/aqua?category=independent-house-water-conditioner',
  },
]

/** Home page band for Ecozynth Aqua: hard water problems and where to start. */
export const AquaBand = () => (
  <div className="grid gap-8 rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12 lg:p-10">
    <div>
      <Eyebrow>Ecozynth Aqua</Eyebrow>
      <h2 className="mt-2 text-3xl leading-tight font-semibold sm:text-4xl">Hard water at home?</h2>
      <p className="mt-3 max-w-xl text-muted">
        Bengaluru borewell and tanker water is often hard. Answer 3 quick questions and we will
        suggest the right softener or filter for your home.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link className={buttonClasses({ size: 'lg' })} href="/filter-guide">
          Which filter do I need?
        </Link>
        <Link className={buttonClasses({ size: 'lg', variant: 'outline' })} href="/aqua">
          Shop Aqua
        </Link>
      </div>
    </div>
    <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line">
      {problems.map(({ icon: ProblemIcon, title, fix, href }) => (
        <li key={title}>
          <Link className="group flex items-center gap-4 p-4 hover:bg-surface-hover" href={href}>
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-green-light text-brand-green-dark"
            >
              <ProblemIcon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-ink">{title}</span>
              <span className="block text-sm text-muted">{fix}</span>
            </span>
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  </div>
)
