import type { Metadata } from 'next'

import { BlockTitle, CheckList, PageShell, TextSection, TileGrid, type TileItem } from '@/components/ecozynth/blocks'
import { Placeholder } from '@/components/ecozynth/Placeholder'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { COMPANY } from '@/demo/config'
import { siteImages } from '@/demo/data/images'

export const metadata: Metadata = {
  title: 'About Us',
  description: `${COMPANY.legalName} is a Bengaluru-based renewable solar energy service provider: rooftop solar, solar water heaters, pumps, heat pumps and solar lighting.`,
}

/** Content from the Ecozynth company profile. */
const services: TileItem[] = [
  {
    title: 'On-grid solar systems',
    text: 'Rooftop systems with or without the government subsidy, using micro and string inverters.',
    icon: 'home-solar',
    tone: 'solar',
  },
  {
    title: 'Off-grid solar systems',
    text: 'Independent setups with battery backup and no grid export, using V-Guard, Luminous and equivalent products.',
    icon: 'battery',
    tone: 'solar',
  },
  {
    title: 'Hybrid solar systems',
    text: 'On-grid solar with LiFePO₄ battery backup, with brands such as Studer, Deye, Solinteg and Lithium Valley.',
    icon: 'inverter',
    tone: 'solar',
  },
  {
    title: 'Solar water pumping',
    text: 'For agriculture and irrigation, drinking water supply and remote sites: grid-independent, with zero fuel cost.',
    icon: 'droplet',
    tone: 'solar',
  },
  {
    title: 'Solar water heaters (ETC & FPC)',
    text: 'Evacuated tube collectors for homes, and flat plate collectors for higher pressure, commercial and industrial use.',
    icon: 'sun',
    tone: 'solar',
  },
  {
    title: 'Heat pumps',
    text: 'Energy-efficient water heating that works in all weather and saves up to 70% energy compared to electric geysers.',
    icon: 'appliance',
    tone: 'solar',
  },
  {
    title: 'Solar street & garden lights',
    text: 'All-in-one lights with dusk-to-dawn operation, motion sensors and long battery life for streets, societies and parks.',
    icon: 'panel',
    tone: 'solar',
  },
  {
    title: 'AMC & O&M plans',
    text: 'Tailored maintenance contracts that minimise downtime, maximise output and keep your warranties valid.',
    icon: 'wrench',
    tone: 'solar',
  },
  {
    title: 'Aqua water solutions',
    text: 'Water softeners and shower, tap, tank and appliance filters for cleaner, softer water at home.',
    icon: 'softener',
    tone: 'aqua',
  },
]

const whyChoose = [
  'End-to-end solar project execution, from survey to commissioning',
  'Zero-cost EMI, or 20% upfront with the rest in EMIs',
  'In-house, professionally certified installation teams',
  'Durable HDGI, galvanised iron and aluminium structures for a long system life',
  'Routine audits and system cleaning by our own teams',
  'Strong after-sales and maintenance support',
  'Over 25 years of combined industry experience',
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

const whoWeServe: TileItem[] = [
  { title: 'Homes', text: 'Rooftop solar with subsidy help, solar water heaters and Aqua water solutions.', icon: 'user' },
  { title: 'Housing societies', text: 'Common-area solar, street and garden lighting, and water heating for apartments.', icon: 'building' },
  { title: 'Businesses', text: 'Commercial rooftop solar, heat pumps and solar water heating for hotels, hospitals and offices.', icon: 'factory' },
  { title: 'Farms and remote sites', text: 'Solar water pumping for irrigation and drinking water, with no fuel cost.', icon: 'droplet' },
]

export default function AboutPage() {
  return (
    <PageShell
      crumbs={[{ label: 'About' }]}
      description="Reliable solar. Responsible future. A Bengaluru-based renewable energy company helping homes and businesses go solar."
      title="About Ecozynth"
    >
      <TextSection
        paragraphs={[
          `${COMPANY.legalName} is a renewable solar energy service provider based in Bengaluru, partnered with leading names in the industry. The company was founded and incorporated in ${COMPANY.incorporatedYear}.`,
          'We design, supply and install rooftop solar for homes, housing societies and businesses, along with solar water heaters, solar water pumps, heat pumps and solar street lights. Every project is handled end to end by our own certified installation teams, with EMI options and after-sales support.',
          'Alongside solar, our Aqua range brings water softeners and filters to Indian homes, so you can get cleaner water and cleaner power from one trusted team.',
        ]}
        photo={siteImages.about}
        title="Who we are"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4 sm:p-6">
          <TextSection
            level="h3"
            paragraphs={[
              'To drive the adoption of renewable energy by delivering dependable solutions that prioritise customer satisfaction and environmental sustainability.',
            ]}
            title="Our mission"
          />
        </Card>
        <Card className="p-4 sm:p-6">
          <TextSection
            level="h3"
            paragraphs={[
              'To establish a trusted renewable energy company committed to serving our customers while preserving nature by promoting sustainable energy solutions.',
            ]}
            title="Our vision"
          />
        </Card>
      </div>

      <BlockTitle>Our founder</BlockTitle>
      <Card className="grid gap-6 p-4 sm:p-6 md:grid-cols-[220px_1fr]">
        <Placeholder aspect="square" icon="user" />
        <div>
          <h3 className="text-lg font-semibold">{COMPANY.founder.name}</h3>
          <p className="text-sm text-muted">{COMPANY.founder.role}</p>
          <p className="mt-3 text-muted">
            {COMPANY.founder.name} is a seasoned professional in the solar energy industry with over 13 years of hands-on experience since
            2012. Before establishing Ecozynth, he worked across many areas of the solar sector, building deep expertise in solar PV
            systems, energy-efficient technologies and sustainable project delivery.
          </p>
          <p className="mt-3 text-muted">
            He started Ecozynth to make clean energy accessible to homes, businesses and communities across India. Under his leadership,
            the company delivers solar solutions that are technically sound, environmentally responsible and backed by a customer-first
            approach.
          </p>
          <blockquote className="mt-4 border-l-4 border-brand-green pl-4 font-medium">
            “Our goal at Ecozynth is simple yet powerful: to provide quality solar services to everyone, helping the Earth become cleaner,
            greener and more sustainable.”
          </blockquote>
        </div>
      </Card>

      <BlockTitle>What we offer</BlockTitle>
      <TileGrid items={services} />

      <BlockTitle>Why choose Ecozynth</BlockTitle>
      <CheckList items={whyChoose} />

      <BlockTitle>Brands we work with</BlockTitle>
      <ul className="flex flex-wrap gap-2">
        {brands.map((brand) => (
          <li className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium" key={brand}>
            {brand}
          </li>
        ))}
        <li className="px-2 py-2 text-sm text-muted">and many more</li>
      </ul>

      <BlockTitle>Who we serve</BlockTitle>
      <TileGrid columns={4} items={whoWeServe} />

      <Card className="mt-10 flex flex-col gap-4 bg-surface-alt p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-xl font-semibold">Go solar. Live brighter.</p>
          <p className="text-muted">Book a free site survey and get an exact quote with EMI options.</p>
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
