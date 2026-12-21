import { MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'

import { BlockTitle, PageShell } from '@/components/ecozynth/blocks'
import { Accordion } from '@/components/ecozynth/ui/Accordion'
import { ButtonLink, buttonClasses } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { CONTACT } from '@/demo/config'
import { faqCategories, faqs } from '@/demo/data/faqs'

export const metadata: Metadata = { title: 'FAQ' }

export default function FaqPage() {
  return (
    <PageShell
      description="Quick answers about orders, delivery, Aqua products, solar, warranty, service and payments."
      title="Frequently asked questions"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <div className="min-w-0">
          <nav
            aria-label="FAQ categories"
            className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {faqCategories.map((c) => (
              <a
                className="inline-flex min-h-11 shrink-0 items-center rounded-lg border border-line bg-surface px-3 text-[13px] lg:min-h-9 font-medium whitespace-nowrap hover:border-ink/30 hover:bg-surface-hover"
                href={`#${c.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                key={c}
              >
                {c}
              </a>
            ))}
          </nav>
          {faqCategories.map((c) => (
            <section key={c}>
              <BlockTitle id={c.toLowerCase().replace(/[^a-z]+/g, '-')}>{c}</BlockTitle>
              <Accordion
                items={faqs
                  .filter((f) => f.category === c)
                  .map((f) => ({ id: f.id, title: f.question, content: f.answer }))}
              />
            </section>
          ))}
        </div>
        <aside className="h-fit lg:sticky lg:top-24">
          <Card className="p-6">
            <h2 className="font-semibold">Still need help?</h2>
            <p className="mt-1 text-sm text-muted">
              Our team can help with orders, products, solar quotes and service. We are available{' '}
              {CONTACT.hours}.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                className={buttonClasses({ fullWidth: true })}
                href={CONTACT.whatsappHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden className="size-4" />
                WhatsApp us
              </a>
              <a
                className={buttonClasses({ variant: 'outline', fullWidth: true })}
                href={CONTACT.phoneHref}
              >
                <Phone aria-hidden className="size-4" />
                Call {CONTACT.phoneDisplay}
              </a>
              <ButtonLink fullWidth href="/contact" variant="ghost">
                Send us a message
              </ButtonLink>
            </div>
          </Card>
        </aside>
      </div>
    </PageShell>
  )
}
