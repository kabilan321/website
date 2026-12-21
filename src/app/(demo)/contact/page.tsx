import { Clock, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { PageShell } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { Eyebrow } from '@/components/ecozynth/ui/Eyebrow'
import { CALLBACK_TIME, CONTACT, PHONES } from '@/demo/config'
import { siteImages } from '@/demo/data/images'
import { getShopProduct } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Contact Us' }

const linkClass =
  'inline-flex min-h-11 items-center lg:min-h-8 font-medium text-ink underline decoration-line underline-offset-4 hover:text-brand-green-dark hover:decoration-brand-green-dark'

const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`

const details: { title: string; icon: LucideIcon; body: ReactNode }[] = [
  { title: "We're open", icon: Clock, body: CONTACT.hours },
  {
    title: 'Office location',
    icon: MapPin,
    body: (
      <span className="flex flex-col gap-1">
        <span>{CONTACT.address}</span>
        <a className={linkClass} href={directionsHref} rel="noopener noreferrer" target="_blank">
          Get directions
        </a>
      </span>
    ),
  },
  {
    title: 'Call us directly',
    icon: Phone,
    body: (
      <span className="flex flex-col">
        {PHONES.map((p) => (
          <a className={linkClass} href={p.href} key={p.href}>
            {p.display}
          </a>
        ))}
      </span>
    ),
  },
  {
    title: 'Send a message',
    icon: Mail,
    body: (
      <span className="flex flex-col">
        <a className={linkClass} href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <a
          className={linkClass}
          href={CONTACT.whatsappHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          WhatsApp {CONTACT.whatsappDisplay}
        </a>
      </span>
    ),
  },
]

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>
}) {
  const handle = (await searchParams).product
  const product = handle && /^[a-z0-9-]+$/i.test(handle) ? await getShopProduct(handle) : undefined

  return (
    <PageShell
      banner={{
        image: siteImages.bannerContact,
        eyebrow: 'Here to help',
        imagePosition: 'object-[50%_40%]',
      }}
      title="Contact"
    >
      <div className="grid gap-10 py-4 lg:grid-cols-2 lg:gap-16 lg:py-8">
        <div>
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="mt-3 text-2xl leading-tight font-semibold sm:text-3xl">
            How can we help?
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Questions about a water filter, an order, a solar quote or a service visit? Call or
            WhatsApp us, or send a message and our team will call you {CALLBACK_TIME}.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {details.map(({ title, icon: DetailIcon, body }) => (
              <li key={title}>
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <DetailIcon aria-hidden className="size-4 text-brand-green-dark" />
                  {title}
                </p>
                <div className="mt-1.5 text-muted">{body}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-surface-alt p-6 sm:p-10">
          <h2 className="mb-6 text-2xl font-semibold">Send us a message</h2>
          <DummyForm
            className="sm:grid-cols-1"
            collection="contact-messages"
            fields={[
              {
                name: 'topic',
                label: "What's this about?",
                type: 'select',
                required: true,
                full: true,
                options: ['Aqua order', 'Solar quote', 'Service', 'Dealer or bulk', 'Other'],
                defaultValue: product
                  ? product.division === 'solar'
                    ? 'Solar quote'
                    : 'Aqua order'
                  : undefined,
              },
              { name: 'name', label: 'Name', type: 'name', required: true, full: true },
              { name: 'email', label: 'Email', type: 'email', required: true, full: true },
              { name: 'phone', label: 'Phone', type: 'phone', required: true, full: true },
              {
                name: 'message',
                label: 'Message',
                type: 'textarea',
                required: true,
                check: 'longText',
                full: true,
                defaultValue: product ? `I have a question about ${product.name}.` : undefined,
              },
            ]}
            productHandle={product?.slug}
            referencePrefix="CT"
            submitLabel="Send message"
            successTitle="Message sent"
          />
        </div>
      </div>
    </PageShell>
  )
}
