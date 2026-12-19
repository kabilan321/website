import type { Metadata } from 'next'
import Link from 'next/link'

import { BlockTitle, CheckList, PageShell, Steps } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { Card } from '@/components/ecozynth/ui/layout'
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
    text: 'Once you approve, we install the system and help with net metering and the subsidy paperwork for homes.',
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
  const product = params.product && /^[a-z0-9-]+$/i.test(params.product) ? await getShopProduct(params.product) : undefined
  const kw = cleanNumber(params.kw, 1000)
  const bill = cleanNumber(params.bill, 10_000_000)
  const interest = product?.name ?? (kw ? `About ${kw} kW rooftop system (from the calculator)` : '')
  return (
    <PageShell
      crumbs={[{ label: 'Solar', href: '/solar' }, { label: 'Get a quote' }]}
      description="Tell us a little about your property and electricity bill. We will visit for a free site survey and give you an exact quote, with no obligation to buy."
      title="Get a quote / book a free site survey"
    >
      <Card className="p-4 sm:p-6">
        <DummyForm
          collection="solar-leads"
          productHandle={product?.slug}
          fields={[
            { name: 'propertyType', label: 'Property type', type: 'radio', required: true, options: ['Home', 'Business'] },
            { name: 'interest', label: 'System interest', type: 'text', defaultValue: interest, full: true },
            { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
            { name: 'city', label: 'City', type: 'text', required: true },
            { name: 'state', label: 'State', type: 'state', required: true },
            { name: 'bill', label: 'Monthly bill (₹)', type: 'text', required: true, check: 'number', defaultValue: bill },
            { name: 'roofType', label: 'Roof type', type: 'select', options: ['RCC', 'Metal sheet', 'Tiled', 'Other'], required: true },
            { name: 'roofArea', label: 'Roof area (sq ft)', type: 'text', check: 'number' },
            { name: 'date', label: 'Preferred survey date', type: 'date', required: true, check: 'visitDate' },
            { name: 'slot', label: 'Time slot', type: 'select', options: ['9–12 am', '12–3 pm', '3–6 pm'], required: true },
            { name: 'name', label: 'Full name', type: 'name', required: true },
            { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
            { name: 'email', label: 'Email', type: 'email', full: true },
            { name: 'consent', label: 'I agree to be contacted about my enquiry', type: 'checkbox', required: true },
          ]}
          referencePrefix="SQ"
          submitLabel="Book free site survey"
          successText="Thank you. Our solar advisor will call you within 48 hours to confirm your survey date and answer any questions."
          successTitle="Survey request received"
        />
      </Card>
      <BlockTitle>What happens next</BlockTitle>
      <Steps steps={nextSteps} />
      <BlockTitle>Why book a survey</BlockTitle>
      <CheckList
        items={[
          'The site survey is free, with no obligation to buy',
          'A quote based on your actual roof, not a guess',
          'Clear pricing before any work starts',
          'Help with net metering and subsidy paperwork for homes',
        ]}
      />
      <p className="mt-6 text-muted">
        Want a rough idea first?{' '}
        <Link className="text-brand-green-dark underline" href="/solar-calculator">
          Try the solar calculator
        </Link>{' '}
        or read about the{' '}
        <Link className="text-brand-green-dark underline" href="/solar-subsidy">
          solar subsidy for homes
        </Link>
        .
      </p>
    </PageShell>
  )
}
