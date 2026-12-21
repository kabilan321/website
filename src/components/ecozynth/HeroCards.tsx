import Link from 'next/link'

import { siteImages, type SiteImage } from '@/demo/data/images'

import { ResponsiveImage } from './ResponsiveImage'
import { cn } from './ui/cn'

type HeroCard = {
  division: 'aqua' | 'solar'
  label: string
  title: string
  text: string
  image: SiteImage
  href: string
  cta: string
}

const cards: HeroCard[] = [
  {
    division: 'solar',
    label: 'Ecozynth Solar',
    title: 'Solar that fits your roof and your bill',
    text: 'On-grid, off-grid and hybrid systems, installed by our own team.',
    image: siteImages.cardSolar,
    href: '/solar',
    cta: 'View solar systems',
  },
  {
    division: 'aqua',
    label: 'Ecozynth Aqua',
    title: 'Soft water at every tap',
    text: 'Water softeners and filters that stop scaling, white marks and dry hair.',
    image: siteImages.cardAqua,
    href: '/aqua',
    cta: 'Shop Aqua',
  },
]

/** The two division cards along the bottom of the home hero (glass style). */
export const HeroCards = () => (
  <ul className="grid gap-4 lg:grid-cols-2">
    {cards.map((card) => (
      <li
        className="grid gap-5 rounded-2xl border border-surface/20 bg-ink/40 p-4 text-left text-surface backdrop-blur-md sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:p-5"
        key={card.division}
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl sm:aspect-auto sm:min-h-40">
          <ResponsiveImage
            image={card.image}
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw"
          />
        </div>
        <div className="flex flex-col">
          <span
            className={cn(
              'inline-flex w-fit rounded-md px-2.5 py-1 text-xs font-semibold text-ink',
              card.division === 'aqua' ? 'bg-aqua' : 'bg-solar',
            )}
          >
            {card.label}
          </span>
          <h2 className="mt-3 text-xl leading-snug font-semibold text-surface sm:text-2xl">
            {card.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-surface/80">{card.text}</p>
          <Link
            className="mt-5 inline-flex min-h-11 w-fit items-center rounded-xl border border-surface/70 px-5 text-sm font-semibold text-surface transition hover:bg-surface hover:text-ink sm:mt-auto"
            href={card.href}
          >
            {card.cta}
          </Link>
        </div>
      </li>
    ))}
  </ul>
)
