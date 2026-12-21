import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { BlockTitle, CheckList, PageShell, TextSection } from '@/components/ecozynth/blocks'
import { Icon } from '@/components/ecozynth/icons'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { COMPANY, EMI_NOTE } from '@/demo/config'
import { siteImages } from '@/demo/data/images'
import type { IconName } from '@/demo/data/types'

export const metadata: Metadata = {
  title: 'About Us',
  description: `${COMPANY.legalName} is a Bengaluru team for clean water and clean power: rooftop solar, water softeners and filters, installed and serviced by our own people.`,
}

/** Content from the Ecozynth company profile. `href` = sold in our shop; no href = on enquiry. */
type Offer = { title: string; text: string; icon: IconName; href?: string }

const offers: Offer[] = [
  {
    title: 'On-grid solar systems',
    text: 'Rooftop systems with or without the government subsidy, using micro and string inverters.',
    icon: 'home-solar',
    href: '/solar',
  },
  {
    title: 'Hybrid solar systems',
    text: 'On-grid solar with LiFePO₄ battery backup, with brands such as Studer, Deye, Solinteg and Lithium Valley.',
    icon: 'inverter',
    href: '/solar',
  },
  {
    title: 'Off-grid solar systems',
    text: 'Independent setups with battery backup and no grid export, using V-Guard, Luminous and equivalent products.',
    icon: 'battery',
    href: '/solar',
  },
  {
    title: 'Aqua water solutions',
    text: 'Water softeners and shower, tap, tank and appliance filters for cleaner, softer water at home.',
    icon: 'softener',
    href: '/aqua',
  },
  {
    title: 'AMC & service plans',
    text: 'Maintenance plans that keep your solar and water systems working well and your warranties valid.',
    icon: 'wrench',
    href: '/service-request',
  },
  {
    title: 'Solar water pumping',
    text: 'For irrigation, drinking water supply and remote sites, with no fuel cost.',
    icon: 'droplet',
  },
  {
    title: 'Solar water heaters (ETC & FPC)',
    text: 'Evacuated tube collectors for homes, and flat plate collectors for commercial and industrial use.',
    icon: 'sun',
  },
  {
    title: 'Heat pumps',
    text: 'Energy-efficient water heating that works in all weather, for homes, hotels and hostels.',
    icon: 'appliance',
  },
  {
    title: 'Solar street & garden lights',
    text: 'All-in-one lights with dusk-to-dawn operation for streets, housing societies and parks.',
    icon: 'panel',
  },
]

const whyChoose = [
  'End-to-end solar projects, from survey to commissioning',
  'BESCOM approval and PM Surya Ghar subsidy paperwork handled for you',
  'Our own installation and service teams',
  'Durable HDGI, galvanised iron and aluminium structures for a long system life',
  'Routine audits and system cleaning by our own teams',
  EMI_NOTE,
]

const brands = [
  'Adani Solar',
  'Premier Energies',
  'RenewSys',
  'V-Guard',
  'Luminous',
  'Deye',
  'Solinteg',
  'Studer',
  'Lithium Valley',
  'SolarEdge',
  'Enphase',
]

const whoWeServe: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Homes',
    text: 'Rooftop solar with subsidy help, and soft water for every tap.',
    icon: 'user',
  },
  {
    title: 'Housing societies',
    text: 'Common-area solar, lighting and water solutions for apartments.',
    icon: 'building',
  },
  {
    title: 'Businesses',
    text: 'Commercial rooftop solar for offices, shops, hotels and hospitals.',
    icon: 'factory',
  },
  {
    title: 'Farms and remote sites',
    text: 'Solar water pumping with no fuel cost.',
    icon: 'droplet',
  },
]

export default function AboutPage() {
  return (
    <PageShell
      banner={{
        image: siteImages.bannerAbout,
        imagePosition: 'object-[center_15%]',
        eyebrow: 'Reliable solar. Responsible future.',
      }}
      description="Clean water and clean power for homes and businesses: rooftop solar, water softeners and filters, with installation and after-sales service."
      title="About us"
    >
      <TextSection
        paragraphs={[
          `${COMPANY.legalName} is a Bengaluru-based clean energy and water company, founded in ${COMPANY.incorporatedYear}. We partner with leading brands to supply, install and service the products we sell.`,
          'We design and install rooftop solar for homes, housing societies and businesses, and take care of BESCOM approvals and subsidy paperwork. Every project is handled end to end by our own installation teams, with after-sales support.',
          'Alongside solar, our Aqua range brings water softeners and filters to Indian homes, so you get cleaner water and cleaner power from one team.',
        ]}
        photo={siteImages.aboutWho}
        title="Who we are"
      />

      <section className="mt-6 grid gap-6 rounded-[var(--radius-card)] bg-brand-green-light p-6 sm:p-8 md:grid-cols-2 md:gap-10">
        <div>
          <h2 className="font-heading text-lg font-semibold">Our mission</h2>
          <p className="mt-2 text-ink/80">
            Make rooftop solar and soft, clean water simple for Bengaluru homes and businesses: one
            team that surveys, installs, handles the BESCOM and subsidy paperwork, and services what
            it installs.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-lg font-semibold">Our vision</h2>
          <p className="mt-2 text-ink/80">
            To be the team Karnataka families and businesses trust for clean power and clean water,
            with honest advice before the sale and dependable support long after it.
          </p>
        </div>
      </section>

      <BlockTitle>Our founder</BlockTitle>
      <Card className="p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-green-light font-heading text-lg font-semibold text-brand-green-dark"
          >
            {COMPANY.founder.name.charAt(0)}
          </span>
          <div>
            <h3 className="text-lg font-semibold">{COMPANY.founder.name}</h3>
            <p className="text-sm text-muted">{COMPANY.founder.role}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
          <div className="space-y-3 text-ink/80">
            <p>
              {COMPANY.founder.name} has worked in the solar energy industry since 2012. Before
              establishing Ecozynth, he worked across many areas of the solar sector, building deep
              expertise in solar PV systems, energy-efficient technologies and project delivery.
            </p>
            <p>
              He started Ecozynth to make clean energy accessible to homes, businesses and
              communities, with solutions that are technically sound and backed by a customer-first
              approach.
            </p>
          </div>
          <blockquote className="self-start border-l-4 border-brand-green pl-4 font-medium">
            “Our goal at Ecozynth is simple yet powerful: to provide quality solar services to
            everyone, helping the Earth become cleaner, greener and more sustainable.”
          </blockquote>
        </div>
      </Card>

      <section className="mt-10 rounded-[var(--radius-card)] bg-surface-alt p-6 sm:p-8">
        <h2 className="text-xl font-semibold sm:text-2xl">What we offer</h2>
        <p className="mt-1 text-muted">Products in our shop, plus projects we take on enquiry.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <li
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5"
              key={offer.title}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-green-light text-brand-green-dark">
                  <Icon aria-hidden className="size-5" name={offer.icon} />
                </span>
                {offer.href ? null : (
                  <span className="rounded-md bg-surface-alt px-2 py-0.5 text-xs font-semibold text-muted">
                    On enquiry
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-semibold">{offer.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted">{offer.text}</p>
              <Link
                className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-green-dark hover:underline"
                href={offer.href ?? '/bulk-enquiry'}
              >
                {offer.href ? 'View products' : 'Send an enquiry'}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-semibold">Who we serve</h3>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whoWeServe.map((item) => (
            <li className="flex gap-3" key={item.title}>
              <Icon
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-brand-green-dark"
                name={item.icon}
              />
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-semibold sm:text-2xl">Why choose Ecozynth</h2>
          <CheckList items={whyChoose} />
        </div>
        <div>
          <h2 className="mb-4 text-xl font-semibold sm:text-2xl">Brands we work with</h2>
          <ul className="flex flex-wrap gap-2">
            {brands.map((brand) => (
              <li
                className="rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] font-medium"
                key={brand}
              >
                {brand}
              </li>
            ))}
            <li className="px-2 py-1.5 text-[13px] text-muted">and more</li>
          </ul>
        </div>
      </section>

      <Card className="mt-12 flex flex-col gap-4 bg-surface-alt p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-xl font-semibold">
            Talk to us about your home or business
          </p>
          <p className="text-muted">
            Book a free site survey for solar, or ask us which water solution fits your home.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/solar-quote">Book a free site survey</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </Card>
    </PageShell>
  )
}
