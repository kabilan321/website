import { ChevronDown, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'

import { COMPANY, CONTACT } from '@/demo/config'
import { footerColumns } from '@/demo/routes'

import { Logo } from '../Logo'
import { Container } from '../ui/layout'
import { socialProfiles } from './socials'

const socials = socialProfiles

const linkClass =
  'inline-flex min-h-11 items-center text-sm text-muted hover:text-ink hover:underline lg:min-h-9'

export const Footer = () => (
  <footer className="mt-auto border-t border-line bg-surface-alt">
    <Container className="py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,4fr)]">
        {/* Brand + contact */}
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-xs text-sm text-muted">
            Clean water and clean energy for Indian homes. Water softeners and filters, and rooftop
            solar with installation and after-sales support.
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            <li className="flex flex-wrap items-center gap-x-2">
              <Phone aria-hidden className="size-4 text-brand-slate" />
              <a
                className="inline-flex min-h-11 items-center hover:underline lg:min-h-9"
                href={CONTACT.phoneHref}
              >
                {CONTACT.phoneDisplay}
              </a>
              <span className="text-muted">·</span>
              <a
                className="inline-flex min-h-11 items-center gap-1.5 hover:underline lg:min-h-9"
                href={CONTACT.whatsappHref}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden className="size-4 text-brand-slate" /> WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2 py-1 text-muted">
              <Clock aria-hidden className="size-4 shrink-0 text-brand-slate" /> {CONTACT.hours}
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-2 hover:underline lg:min-h-9"
                href={`mailto:${CONTACT.email}`}
              >
                <Mail aria-hidden className="size-4 text-brand-slate" /> {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-2 py-2 text-muted">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-slate" />{' '}
              {CONTACT.address}
            </li>
          </ul>
          {socials.length ? (
            <ul aria-label="Social media" className="mt-3 flex gap-1">
              {socials.map(({ label, icon: SocialIcon, href }) => (
                <li key={label}>
                  <a
                    aria-label={label}
                    className="inline-flex size-11 items-center justify-center rounded-[var(--radius-ui)] text-brand-slate hover:bg-surface-hover"
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <SocialIcon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Link columns: grid on desktop, accordions on mobile */}
        <nav aria-label="Footer">
          <div className="hidden gap-6 md:grid md:grid-cols-3 lg:grid-cols-5">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-2 text-sm font-semibold">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link className={linkClass} href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="divide-y divide-line border-y border-line md:hidden">
            {footerColumns.map((column) => (
              <details className="group" key={column.title}>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                  {column.title}
                  <ChevronDown
                    aria-hidden
                    className="size-5 text-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <ul className="pb-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link className={linkClass} href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </nav>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
        </p>
      </div>
    </Container>
  </footer>
)
