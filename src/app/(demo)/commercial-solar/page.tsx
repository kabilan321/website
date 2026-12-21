import {
  BadgePercent,
  Building2,
  ClipboardCheck,
  Factory,
  GraduationCap,
  Hospital,
  Home,
  Hotel,
  LineChart,
  ShieldCheck,
  Store,
  Warehouse,
  Wrench,
  Zap,
} from 'lucide-react'
import type { Metadata } from 'next'

import { PageShell } from '@/components/ecozynth/blocks'
import {
  BlockHeading,
  EnquiryIntro,
  EnquiryLayout,
  FormCard,
  HighlightGrid,
  StepList,
  type Highlight,
} from '@/components/ecozynth/enquiry/EnquiryBlocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { BESCOM_TARIFF } from '@/demo/data/bescom-tariff'
import { siteImages } from '@/demo/data/images'
import { formatINR, formatNumber } from '@/demo/format'
import { calculateSavings } from '@/demo/solar-savings'
import { SOLAR_WORKMANSHIP_WARRANTY_YEARS } from '@/demo/data/policies'
import { getSolarValues } from '@/lib/solar-settings'
import { CALLBACK_TIME } from '@/demo/config'
import { EstimateNote } from '@/components/ecozynth/ui/EstimateNote'

export const metadata: Metadata = {
  title: 'Commercial Solar',
  description:
    'Rooftop solar for factories, offices, schools, hospitals and apartments in Bengaluru: design, BESCOM approvals, installation and maintenance by Ecozynth.',
}

const benefits: Highlight[] = [
  {
    icon: Zap,
    title: 'Lower daytime power costs',
    text: 'Businesses use most power in the day, exactly when solar produces it. Every unit you make is a unit you do not buy from BESCOM.',
  },
  {
    icon: ClipboardCheck,
    title: 'Approvals handled',
    text: 'We prepare the design, apply to BESCOM for net metering and coordinate the inspection.',
  },
  {
    icon: Wrench,
    title: 'Our own installation team',
    text: 'Trained Ecozynth technicians install every project, with sturdy galvanised or aluminium structures.',
  },
  {
    icon: LineChart,
    title: 'Monitoring and maintenance',
    text: 'Track generation online, with cleaning and yearly maintenance plans to keep output high.',
  },
]

const segments: Highlight[] = [
  { icon: Factory, title: 'Factories', text: 'Cut the cost of daytime production.' },
  {
    icon: Building2,
    title: 'Offices and IT parks',
    text: 'Run lights, AC and computers on sunlight.',
  },
  {
    icon: GraduationCap,
    title: 'Schools and colleges',
    text: 'Lower bills and teach clean energy.',
  },
  {
    icon: Hospital,
    title: 'Hospitals and clinics',
    text: 'Steady savings on round-the-clock loads.',
  },
  { icon: Hotel, title: 'Hotels and resorts', text: 'Cut daytime AC, kitchen and laundry costs.' },
  {
    icon: Home,
    title: 'Apartments (RWA)',
    text: 'Power common areas, lifts and pumps. A subsidy is available for housing societies.',
  },
  { icon: Warehouse, title: 'Warehouses', text: 'Large roofs, ideal for big systems.' },
  { icon: Store, title: 'Shops and showrooms', text: 'Smaller systems with quick payback.' },
]

const steps = [
  {
    title: 'Tell us about your site',
    text: 'Share your monthly bill and roof details using the form, WhatsApp or a call.',
  },
  {
    title: 'Site survey and load study',
    text: 'Our engineer checks the roof, shading and your power use through the day.',
  },
  {
    title: 'Proposal with savings',
    text: 'You get the system design, price, expected generation and payback in writing.',
  },
  {
    title: 'Approvals and installation',
    text: 'We handle BESCOM approvals and install with minimal disturbance to your work.',
  },
  {
    title: 'Switch on and monitor',
    text: 'Net meter, commissioning, and online monitoring from day one.',
  },
]

/** Example shown on the page: a business paying this much a month. */
const EXAMPLE_BILL = 50000

/** Typical plant sizes shown as cards, in kW. */
const PLANT_SIZES = [10, 25, 50, 100] as const

/** "about ₹41,000": round to the nearest thousand for approximate figures. */
const aboutINR = (value: number) => `about ${formatINR(Math.round(value / 1000) * 1000)}`

const taxAndWarranty: Highlight[] = [
  {
    icon: BadgePercent,
    title: 'Tax benefits',
    text: 'Businesses may be able to claim accelerated depreciation on a solar plant. Please check with your CA for your case.',
  },
  {
    icon: ShieldCheck,
    title: 'Panel and inverter warranty',
    text: 'Panels and inverters are covered by their manufacturer warranties, shown in your proposal for the exact brand and model.',
  },
  {
    icon: Wrench,
    title: `${SOLAR_WORKMANSHIP_WARRANTY_YEARS}-year workmanship warranty`,
    text: 'Ecozynth covers the wiring, mounting structure and fitting done by our team.',
  },
]

export default async function CommercialSolarPage() {
  const values = await getSolarValues()
  const example = calculateSavings(
    {
      connection: 'business',
      mode: 'bill',
      bill: EXAMPLE_BILL,
      units: 0,
      loadKw: Math.ceil(EXAMPLE_BILL / 1200),
      roofSqft: 0,
      subsidy: false,
    },
    values,
  )
  const plants = PLANT_SIZES.map((kw) => {
    const result = calculateSavings(
      {
        connection: 'business',
        mode: 'units',
        bill: 0,
        units: kw * values.UNITS_PER_KW_PER_MONTH,
        loadKw: kw,
        roofSqft: 0,
        subsidy: false,
      },
      values,
    )
    return { kw, result }
  })
  const tariff = BESCOM_TARIFF.connection.business

  return (
    <PageShell
      banner={{ image: siteImages.bannerCommercial, eyebrow: 'Rooftop solar for businesses' }}
      description="Solar plants for factories, offices, schools, hospitals and apartments, designed, installed and maintained by Ecozynth."
      title="Commercial solar"
    >
      <EnquiryLayout
        form={
          <FormCard
            text="Share a few details. Our commercial team will call you to plan a site survey."
            title="Get a commercial proposal"
          >
            <DummyForm
              className="sm:grid-cols-1"
              collection="solar-leads"
              fields={[
                { name: 'company', label: 'Business name', type: 'text', required: true },
                { name: 'name', label: 'Your name', type: 'name', required: true },
                { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
                { name: 'email', label: 'Email', type: 'email' },
                {
                  name: 'propertyType',
                  label: 'Type of property',
                  type: 'select',
                  required: true,
                  options: [
                    'Factory',
                    'Office',
                    'School or college',
                    'Hospital',
                    'Hotel',
                    'Apartment complex',
                    'Warehouse',
                    'Shop or showroom',
                    'Other',
                  ],
                },
                {
                  name: 'bill',
                  label: 'Monthly electricity bill',
                  type: 'select',
                  required: true,
                  options: [
                    'Under ₹25,000',
                    '₹25,000 – ₹1 lakh',
                    '₹1 lakh – ₹5 lakh',
                    'Above ₹5 lakh',
                  ],
                },
                { name: 'roof', label: 'Roof area (sq ft)', type: 'text', check: 'number' },
                {
                  name: 'city',
                  label: 'City',
                  type: 'text',
                  required: true,
                  defaultValue: 'Bengaluru',
                },
              ]}
              referencePrefix="CS"
              submitLabel="Request a proposal"
              successText={`Thank you. Our commercial team will call you ${CALLBACK_TIME} to plan the site survey.`}
              successTitle="Request received"
            />
          </FormCard>
        }
        intro={
          <EnquiryIntro
            cta="Get a proposal"
            label="Free site survey"
            points={['Approvals handled', 'Own installation team', 'Maintenance plans']}
            text="Power your business with sunlight. We design the plant around your roof and your power use, handle BESCOM approvals, install it and keep it running."
            title="Cut your business power bill"
            whatsappText="Hi Ecozynth, I would like a commercial solar proposal for my business."
          />
        }
      >
        <section>
          <BlockHeading
            label="Example"
            text={`Approximate figures for a business on BESCOM ${tariff.schedule} (₹${tariff.energyPerUnit.toFixed(2)} per unit plus charges). Your proposal shows the exact numbers for your site.`}
            title={`A business paying ${formatINR(EXAMPLE_BILL)} a month`}
          />
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Solar plant', value: `${formatNumber(example.systemKw)} kW` },
              { label: 'Saving every month*', value: aboutINR(example.monthlySaving) },
              { label: 'Roof needed', value: `${formatNumber(example.roofNeededSqft)} sq ft` },
              {
                label: 'Pays for itself in',
                value:
                  example.paybackYears === null
                    ? '—'
                    : `${formatNumber(Math.round(example.paybackYears * 10) / 10)} years`,
              },
            ].map((item) => (
              <div className="rounded-2xl border border-line bg-surface p-4" key={item.label}>
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="mt-1 font-heading text-2xl font-semibold">{item.value}</dd>
              </div>
            ))}
          </dl>
          <EstimateNote className="mt-3" />
        </section>

        <section>
          <BlockHeading label="Why Ecozynth" title="Solar that works for your business" />
          <HighlightGrid items={benefits} />
        </section>

        <section>
          <BlockHeading label="Who it is for" title="Built for every kind of business" />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {segments.map(({ icon: Icon, title, text }) => (
              <li className="rounded-2xl border border-line bg-surface p-4" key={title}>
                <Icon aria-hidden className="size-6 text-brand-green-dark" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <BlockHeading
            label="Plant sizes"
            text="Approximate figures for a business that uses all the power it makes. Your proposal shows the exact numbers for your roof."
            title="Typical commercial plants"
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {plants.map(({ kw, result }) => (
              <li
                className="flex flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5"
                key={kw}
              >
                <p className="font-heading text-3xl font-semibold">
                  {kw} <span className="text-lg text-muted">kW</span>
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  <div>
                    <dt className="text-muted">Makes per month</dt>
                    <dd className="font-semibold">
                      about {formatNumber(Math.round(result.generationMonth / 100) * 100)} units
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Roof needed</dt>
                    <dd className="font-semibold">{formatNumber(result.roofNeededSqft)} sq ft</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted">Saving every month*</dt>
                    <dd className="font-semibold text-brand-green-dark">
                      {aboutINR(result.monthlySaving)}
                    </dd>
                  </div>
                </dl>
                <a
                  className={buttonClasses({ variant: 'outline', className: 'mt-5' })}
                  href="#enquiry-form"
                >
                  Get a proposal
                </a>
              </li>
            ))}
          </ul>
          <EstimateNote className="mt-3" />
        </section>

        <section>
          <BlockHeading label="Tax and warranty" title="What else you should know" />
          <HighlightGrid items={taxAndWarranty} />
        </section>

        <section>
          <BlockHeading label="How it works" title="From enquiry to switch-on" />
          <StepList steps={steps} />
        </section>
      </EnquiryLayout>
    </PageShell>
  )
}
