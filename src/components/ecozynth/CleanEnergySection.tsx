import { ArrowUpRight, BatteryCharging, Droplets, Sun, type LucideIcon } from 'lucide-react'
import Link from 'next/link'

import type { SiteImage } from '@/demo/data/images'

import { ResponsiveImage } from './ResponsiveImage'

type Point = { icon: LucideIcon; text: string }

type CleanEnergySectionProps = {
  title: string
  points: Point[]
  image: SiteImage
  cta: { label: string; href: string }
}

export const cleanEnergyPoints: Point[] = [
  {
    icon: Sun,
    text: 'Rooftop solar for homes and businesses that lowers power bills and cuts your carbon footprint.',
  },
  {
    icon: BatteryCharging,
    text: 'Hybrid systems with battery backup, so your lights and fans keep running during power cuts.',
  },
  {
    icon: Droplets,
    text: 'Water softeners and filters that protect your skin, hair and appliances from hard water.',
  },
]

/** Heading, three icon points and a button on the left; a large photo on the right. */
export const CleanEnergySection = ({ title, points, image, cta }: CleanEnergySectionProps) => (
  <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
    <div>
      <h2 className="max-w-xl text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <ul className="mt-8 space-y-4">
        {points.map(({ icon: PointIcon, text }) => (
          <li
            className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-2 pr-5 shadow-sm sm:gap-5"
            key={text}
          >
            <span
              aria-hidden
              className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-brand-green-light text-brand-green-dark sm:size-20"
            >
              <PointIcon className="size-7" strokeWidth={1.75} />
            </span>
            <p className="leading-relaxed text-ink/80">{text}</p>
          </li>
        ))}
      </ul>
      <Link
        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand-green-dark px-6 font-semibold text-surface transition-colors hover:bg-brand-green"
        href={cta.href}
      >
        <ArrowUpRight aria-hidden className="size-5" />
        {cta.label}
      </Link>
    </div>
    <div className="aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/9] lg:aspect-[7/6]">
      <ResponsiveImage
        className="object-[60%_center]"
        image={image}
        sizes="(min-width: 1024px) 680px, 100vw"
      />
    </div>
  </div>
)
