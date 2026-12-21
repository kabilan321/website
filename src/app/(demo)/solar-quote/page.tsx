import { ClipboardCheck, FileText, IndianRupee, Ruler } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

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
import { CALLBACK_TIME } from '@/demo/config'
import { getShopProduct } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Get a Quote' }

const nextSteps = [
  {
    title: 'We call you',
    text: 'A solar advisor calls to understand your electricity use and confirm a survey date and time that suits you.',
  },
  {
    title: 'Free site survey',
    text: 'Our engineer checks your roof space, direction, shade and electrical setup at no cost to you.',
  },
  {
    title: 'Exact quote',
    text: 'You get a written quote with the recommended system size, components, price and any subsidy you may be eligible for.',
  },
  {
    title: 'Installation',
    text: 'Once you approve, we install the system, apply for net metering and file the PM Surya Ghar application for homes.',
  },
]

const SYSTEM_OPTIONS = [
  'Not sure, please advise',
  '2–3 kW',
  '3–5 kW',
  '5 kW or more',
  'Hybrid with battery',
]

const reasons: Highlight[] = [
  {
    icon: ClipboardCheck,
    title: 'Free, no obligation',
    text: 'The site survey costs nothing and you are not obliged to buy.',
  },
  {
    icon: Ruler,
    title: 'Sized for your roof',
    text: 'Your quote is based on your actual roof, shade and power use, not a guess.',
  },
  {
    icon: IndianRupee,
    title: 'Written price upfront',
    text: 'You get the full price in writing before any work starts.',
  },
  {
    icon: FileText,
    title: 'We do the paperwork',
    text: 'We apply for net metering and file the PM Surya Ghar application for you.',
  },
]

/** Digits only, within a sane range, else ''. */
const cleanNumber = (raw: string | undefined, max: number): string => {
  const n = Number(raw)
  return raw && Number.isFinite(n) && n > 0 && n <= max ? String(Math.round(n * 10) / 10) : ''
}

export default async function SolarQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; kw?: string; bill?: string }>
}) {
  const params = await searchParams
  const product =
    params.product && /^[a-z0-9-]+$/i.test(params.product)
      ? await getShopProduct(params.product)
      : undefined
  const kw = cleanNumber(params.kw, 1000)
  const bill = cleanNumber(params.bill, 10_000_000)
  const interest =
    product?.name ?? (kw ? `About ${kw} kW rooftop system (from the calculator)` : '')
  const systemOptions = interest ? [interest, ...SYSTEM_OPTIONS] : SYSTEM_OPTIONS
  return (
    <PageShell
      banner={{ eyebrow: 'Free site survey' }}
      description="Tell us a little about your property and electricity bill. We visit for a free site survey and give you an exact quote, with no obligation to buy."
      title="Get a solar quote"
    >
      <EnquiryLayout
        form={
          <FormCard
            text={`Takes about a minute. We call you ${CALLBACK_TIME} to confirm the visit.`}
            title="Book a free site survey"
          >
            <DummyForm
              className="sm:grid-cols-1"
              collection="solar-leads"
              productHandle={product?.slug}
              fields={[
                { name: 'name', label: 'Full name', type: 'name', required: true },
                { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
                {
                  name: 'propertyType',
                  label: 'Property type',
                  type: 'radio',
                  required: true,
                  options: ['Home', 'Business'],
                },
                {
                  name: 'interest',
                  label: 'System interest',
                  type: 'select',
                  options: systemOptions,
                  defaultValue: interest || SYSTEM_OPTIONS[0],
                },
                {
                  name: 'bill',
                  label: 'Monthly bill (₹)',
                  type: 'text',
                  required: true,
                  check: 'number',
                  defaultValue: bill,
                },
                { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
                {
                  name: 'city',
                  label: 'City',
                  type: 'text',
                  required: true,
                  defaultValue: 'Bengaluru',
                },
                {
                  name: 'roofType',
                  label: 'Roof type',
                  type: 'select',
                  options: ['RCC', 'Metal sheet', 'Tiled', 'Other'],
                  required: true,
                },
                { name: 'roofArea', label: 'Roof area (sq ft)', type: 'text', check: 'number' },
                {
                  name: 'date',
                  label: 'Preferred survey date',
                  type: 'date',
                  required: true,
                  check: 'visitDate',
                },
                {
                  name: 'slot',
                  label: 'Time slot',
                  type: 'select',
                  options: ['9 am–12 pm', '12–3 pm', '3–6 pm'],
                  required: true,
                },
                { name: 'email', label: 'Email', type: 'email' },
              ]}
              referencePrefix="SQ"
              submitLabel="Book free site survey"
              successText={`Thank you. Our solar advisor will call you ${CALLBACK_TIME} to confirm your survey date and answer any questions.`}
              successTitle="Survey request received"
            />
          </FormCard>
        }
        intro={
          <EnquiryIntro
            cta="Book a free survey"
            label="Rooftop solar"
            points={['Free site survey', 'Written quote', 'Subsidy paperwork done for you']}
            text="Our engineer checks your roof and your bill, then you get a written quote for the right system. Homes can get up to ₹78,000 back under PM Surya Ghar."
            title="Find out what solar will cost and save you"
            whatsappText="Hi Ecozynth, I would like a quote for rooftop solar."
          />
        }
      >
        <section>
          <BlockHeading label="Why book a survey" title="An exact quote, not a guess" />
          <HighlightGrid items={reasons} />
        </section>

        <section>
          <BlockHeading label="How it works" title="What happens next" />
          <StepList steps={nextSteps} />
          <p className="mt-6 text-muted">
            Want a rough idea first?{' '}
            <Link className="text-brand-green-dark underline" href="/#savings-calculator">
              Try the savings calculator
            </Link>{' '}
            or read about the{' '}
            <Link className="text-brand-green-dark underline" href="/solar-subsidy">
              solar subsidy for homes
            </Link>
            .
          </p>
        </section>
      </EnquiryLayout>
    </PageShell>
  )
}
