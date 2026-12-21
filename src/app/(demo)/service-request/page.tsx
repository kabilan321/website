import { ArrowRight, ClipboardList, PhoneCall, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/ecozynth/blocks'
import { ResponsiveImage } from '@/components/ecozynth/ResponsiveImage'
import { Badge } from '@/components/ecozynth/ui/Badge'
import { CONTACT } from '@/demo/config'
import { siteImages } from '@/demo/data/images'

export const metadata: Metadata = { title: 'Service / AMC Request' }

const options = [
  {
    href: '/aqua-service',
    image: siteImages.serviceCardAqua,
    label: 'Aqua',
    tone: 'aqua' as const,
    title: 'Water softener or filter',
    text: 'Installation, repair, cartridge replacement and AMC plans.',
  },
  {
    href: '/solar-service',
    image: siteImages.serviceCardSolar,
    label: 'Solar',
    tone: 'solar' as const,
    title: 'Rooftop solar system',
    text: 'Panel cleaning, inverter checks, repairs and AMC plans.',
  },
]

/** Entry point for service requests: sends the customer to the Aqua or Solar service page. */
export default function ServiceRequestPage() {
  return (
    <PageShell
      description="Choose the product that needs a service visit."
      title="Service / AMC request"
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {options.map((option) => (
          <li
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            key={option.href}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-surface-alt">
              <ResponsiveImage
                className="transition-transform duration-500 group-hover:scale-105"
                image={option.image}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="p-6">
              <Badge tone={option.tone}>{option.label}</Badge>
              <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
                <Link
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                  href={option.href}
                >
                  {option.title}
                </Link>
              </h2>
              <p className="mt-2 text-muted">{option.text}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-green-dark">
                Book a service
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-8 grid gap-3 md:grid-cols-3">
        <li className="flex gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <PhoneCall aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-green-dark" />
          <div className="text-sm">
            <p className="font-semibold">Urgent? Call or WhatsApp</p>
            <p className="mt-1 text-muted">
              <a className="text-brand-green-dark underline" href={CONTACT.phoneHref}>
                Call {CONTACT.phoneDisplay}
              </a>{' '}
              or{' '}
              <a
                className="text-brand-green-dark underline"
                href={CONTACT.whatsappHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp us
              </a>
              .
            </p>
          </div>
        </li>
        <li className="flex gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <ClipboardList aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-green-dark" />
          <div className="text-sm">
            <p className="font-semibold">Already booked?</p>
            <p className="mt-1 text-muted">
              <Link className="text-brand-green-dark underline" href="/account/service-requests">
                Track a request
              </Link>{' '}
              in your account.
            </p>
          </div>
        </li>
        <li className="flex gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4">
          <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-green-dark" />
          <div className="text-sm">
            <p className="font-semibold">Under warranty?</p>
            <p className="mt-1 text-muted">
              Covered repairs are free. See the{' '}
              <Link className="text-brand-green-dark underline" href="/policies/warranty-policy">
                warranty policy
              </Link>
              .
            </p>
          </div>
        </li>
      </ul>
    </PageShell>
  )
}
