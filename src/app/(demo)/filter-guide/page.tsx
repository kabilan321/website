import {
  ArrowRight,
  Building,
  GlassWater,
  MessageCircle,
  Sparkles,
  Truck,
  WashingMachine,
  Waves,
  Wind,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/ecozynth/blocks'
import { BlockHeading } from '@/components/ecozynth/enquiry/EnquiryBlocks'
import { AskExpertButton } from '@/components/ecozynth/filter-guide/AskExpertButton'
import { FilterFinder } from '@/components/ecozynth/filter-guide/FilterFinder'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { CONTACT } from '@/demo/config'
import { siteImages } from '@/demo/data/images'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Which Filter Do I Need?',
  description:
    'Answer three quick questions to find the right water softener, conditioner, shower filter or tap filter for your home.',
}

const problems = [
  {
    icon: Sparkles,
    title: 'White marks on taps and tiles',
    text: 'Hard water leaves scale wherever it dries. A softener treats the whole house.',
    label: 'Water softeners',
    href: '/aqua?category=automatic-water-softener',
  },
  {
    icon: Wind,
    title: 'Dry hair and skin after bathing',
    text: 'Chlorine and hardness can leave hair and skin dry. A shower filter helps reduce both where you bathe.',
    label: 'Shower filters',
    href: '/aqua?category=shower-head-filter',
  },
  {
    icon: WashingMachine,
    title: 'Scale in geysers and machines',
    text: 'Scale makes appliances work harder and fail sooner. Treat water at the main line.',
    label: 'Whole-house conditioners',
    href: '/aqua?category=independent-house-water-conditioner',
  },
  {
    icon: GlassWater,
    title: 'Chlorine taste at the kitchen tap',
    text: 'A tap filter helps reduce chlorine and sediment at one tap. It is also the lowest-cost place to start.',
    label: 'Tap filters',
    href: '/aqua?category=tap-filter',
  },
]

const sources = [
  {
    icon: Waves,
    title: 'Borewell water',
    points: [
      'Often very hard (high calcium and magnesium)',
      'Causes heavy scaling and stains',
      'Best fix: a water softener',
    ],
  },
  {
    icon: Building,
    title: 'Municipal (BWSSB) water',
    points: [
      'Usually less hard, but treated with chlorine',
      'Chlorine dries hair and skin',
      'Best fix: a shower filter, plus a conditioner if you also see scale',
    ],
  },
  {
    icon: Truck,
    title: 'Tanker water',
    points: [
      'Quality can change from one load to the next',
      'Often hard, and can carry sediment',
      'Best fix: a water softener. Ask us to check a sample first',
    ],
  },
]

export default async function FilterGuidePage() {
  const { products } = await getShopData('aqua')

  return (
    <PageShell
      banner={{ image: siteImages.bannerFilterGuide, eyebrow: 'Find your filter in 30 seconds' }}
      description="Answer three quick questions about your water. We suggest the right product for your home."
      title="Which filter do I need?"
    >
      <div className="flex flex-col gap-16 sm:gap-20">
        <FilterFinder products={products} />

        <section>
          <BlockHeading label="Know your problem?" title="Choose by problem" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map(({ icon: Icon, title, text, label, href }) => (
              <li
                className="group relative flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                key={title}
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-aqua-50 text-aqua-ink">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
                <Link
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-aqua-ink after:absolute after:inset-0"
                  href={href}
                >
                  {label}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <BlockHeading label="Good to know" title="Borewell, municipal or tanker water?" />
          <div className="grid gap-4 md:grid-cols-3">
            {sources.map(({ icon: Icon, title, points }) => (
              <div className="rounded-2xl border border-line bg-surface p-6" key={title}>
                <h3 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-aqua-50 text-aqua-ink">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  {title}
                </h3>
                <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sm text-muted marker:text-aqua">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-surface-alt p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Still not sure?</h2>
            <p className="mt-1 max-w-xl text-muted">
              WhatsApp us a photo of your tap, tiles or water tank. Our water expert will tell you
              what will work for your home.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className={buttonClasses()}
              href={`${CONTACT.whatsappHref}?text=${encodeURIComponent('Hi Ecozynth, I am not sure which filter I need. Here is a photo of my water problem.')}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden className="size-4" />
              WhatsApp a photo
            </a>
            <AskExpertButton />
          </div>
        </section>
      </div>
    </PageShell>
  )
}
