import { BadgeCheck, CircleX, Landmark } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell, Steps } from '@/components/ecozynth/blocks'
import { BlockHeading, CheckGrid } from '@/components/ecozynth/enquiry/EnquiryBlocks'
import { LeadFormButton } from '@/components/ecozynth/leads/LeadFormButton'
import { Accordion } from '@/components/ecozynth/ui/Accordion'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { cn } from '@/components/ecozynth/ui/cn'
import { estimateSubsidy } from '@/demo/config'
import { siteImages } from '@/demo/data/images'
import { formatINR, formatNumber } from '@/demo/format'
import { getSolarValues } from '@/lib/solar-settings'
import { EstimateNote } from '@/components/ecozynth/ui/EstimateNote'

export const metadata: Metadata = {
  title: 'Solar Subsidy',
  description:
    'PM Surya Ghar rooftop solar subsidy for homes: how much you get, who can apply, and how Ecozynth handles the paperwork for you.',
}

/** Who does each step: most of the work is done by Ecozynth. */
const steps = [
  {
    title: 'Free site survey',
    text: 'We check your roof, your bill and your sanctioned load, and suggest the right system size.',
    us: true,
  },
  {
    title: 'Portal registration',
    text: 'We register you on pmsuryaghar.gov.in with your consumer number and apply for rooftop solar.',
    us: true,
  },
  {
    title: 'BESCOM approval',
    text: 'BESCOM checks your connection and approves the application.',
    us: false,
  },
  {
    title: 'Installation',
    text: 'Our own trained team installs the system, usually in 1 to 2 days.',
    us: true,
  },
  {
    title: 'Net meter and inspection',
    text: 'We coordinate the net meter and the inspection with BESCOM until the system is commissioned.',
    us: true,
  },
  {
    title: 'Subsidy in your bank',
    text: 'The central subsidy is paid directly into your bank account. Nothing is deducted by us.',
    us: false,
  },
]

const documents = [
  'Latest electricity bill (for your consumer number)',
  'Aadhaar card or another photo ID',
  'Proof of house ownership',
  'Bank details (cancelled cheque or passbook)',
]

/** Official scheme guidelines (MNRE). Source for the hybrid-with-battery eligibility line. */
const MNRE_GUIDELINES_URL =
  'https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf'

const faqs = [
  {
    q: 'How long does the subsidy take?',
    a: 'The subsidy is released after the system is commissioned and your bank details are on the portal. The total time depends mainly on how quickly BESCOM approves the application, fits the net meter and completes the inspection. We track each step and tell you if anything is pending.',
  },
  {
    q: 'Is the subsidy paid to me or to Ecozynth?',
    a: 'To you. The central subsidy goes straight into the bank account you register on the portal. You pay for the system first and receive the subsidy after commissioning.',
  },
  {
    q: 'Can businesses get this subsidy?',
    a: 'No. PM Surya Ghar is for homes only. Shops, offices and factories are not covered, but rooftop solar still saves businesses a lot on their power bills.',
  },
  {
    q: 'Can a hybrid system with a battery get the subsidy?',
    a: 'Yes, if it is connected to the grid. The MNRE scheme guidelines allow grid-connected hybrid systems, subject to approval by the state electricity regulator. The subsidy is worked out on the solar panel capacity only, so the battery does not add to it. Off-grid systems are not covered.',
  },
  {
    q: 'We live in an apartment. Can our society get solar?',
    a: 'Yes. Housing societies and RWAs can get a separate subsidy for solar on common areas such as lifts, pumps and lights. Send us a bulk enquiry and we will help your society plan it.',
  },
]

export default async function SolarSubsidyPage() {
  const values = await getSolarValues()
  const { perKwFirstTwo, thirdKw, cap } = values.SUBSIDY
  const slabs = [
    { kw: 1, label: '1 kW system' },
    { kw: 2, label: '2 kW system' },
    { kw: 3, label: '3 kW and above' },
  ].map((s) => ({ ...s, amount: estimateSubsidy(s.kw, 'home', values) }))

  // Worked example for a typical 3 kW home system
  const exampleKw = 3
  const exampleCost = exampleKw * 1000 * values.COST_PER_WATT.home
  const exampleSubsidy = estimateSubsidy(exampleKw, 'home', values)

  return (
    <PageShell
      banner={{ image: siteImages.bannerSubsidy, eyebrow: 'PM Surya Ghar: Muft Bijli Yojana' }}
      description={`Get up to ${formatINR(cap)} back from the Government of India when you put rooftop solar on your home. We handle the paperwork.`}
      title="Solar subsidy"
    >
      <div className="flex flex-col gap-16 sm:gap-20">
        {/* How much */}
        <section>
          <BlockHeading
            label="How much you get"
            text={`${formatINR(perKwFirstTwo)} per kW for the first 2 kW, and ${formatINR(thirdKw)} for the 3rd kW. The most any home can get is ${formatINR(cap)}.`}
            title="Subsidy by system size"
          />
          <ul className="grid gap-4 sm:grid-cols-3">
            {slabs.map((s, i) => {
              const top = i === slabs.length - 1
              return (
                <li
                  className={cn(
                    'rounded-2xl border p-6',
                    top
                      ? 'border-brand-green-dark bg-brand-green-dark text-surface'
                      : 'border-line bg-surface',
                  )}
                  key={s.kw}
                >
                  <p className={cn('text-sm font-medium', top ? 'text-surface/85' : 'text-muted')}>
                    {s.label}
                  </p>
                  <p
                    className={cn(
                      'mt-2 font-heading text-4xl font-semibold',
                      top && 'text-surface',
                    )}
                  >
                    {formatINR(s.amount)}
                  </p>
                  <p className={cn('mt-2 text-sm', top ? 'text-surface/85' : 'text-muted')}>
                    {top ? 'The maximum, for most family homes' : 'Central government subsidy'}
                  </p>
                </li>
              )
            })}
          </ul>

          <div className="mt-6 grid gap-4 rounded-2xl border border-line bg-surface-alt p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div>
              <p className="font-semibold">Example: a {exampleKw} kW system for your home</p>
              <p className="mt-1 text-sm text-muted">
                You pay {formatINR(exampleCost)}* upfront. {formatINR(exampleSubsidy)} is credited
                to your bank account after the system is commissioned. Your exact price comes after
                the free site survey.
              </p>
              <EstimateNote className="mt-2" />
            </div>
            <dl className="grid gap-2 text-sm sm:grid-cols-3 sm:gap-8">
              <div className="flex items-baseline justify-between gap-4 sm:block">
                <dt className="text-muted">System price*</dt>
                <dd className="font-heading text-lg sm:mt-1 font-semibold">
                  {formatINR(exampleCost)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 sm:block">
                <dt className="text-muted">Subsidy back</dt>
                <dd className="font-heading text-lg sm:mt-1 font-semibold text-brand-green-dark">
                  − {formatINR(exampleSubsidy)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 sm:block">
                <dt className="text-muted">Net cost after subsidy*</dt>
                <dd className="font-heading text-lg sm:mt-1 font-semibold">
                  {formatINR(exampleCost - exampleSubsidy)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Eligibility */}
        <section>
          <BlockHeading label="Who can apply" title="Is my home eligible?" />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <BadgeCheck aria-hidden className="size-5 text-brand-green-dark" />
                You can apply if
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                <li>It is a home (independent house, villa or your own flat with roof access)</li>
                <li>
                  The system is connected to the grid: on-grid, or hybrid with a battery (subject to
                  regulator approval; the subsidy is on panel capacity only, not the battery)
                </li>
                <li>The electricity connection is in your name at that address</li>
                <li>
                  You have a roof with some shadow-free space (about{' '}
                  {formatNumber(values.ROOF_SQFT_PER_KW)} sq ft per kW)
                </li>
                <li>You have not already taken a central rooftop solar subsidy</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <CircleX aria-hidden className="size-5 text-danger" />
                Not covered
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                <li>
                  Shops, offices, factories and other businesses (see{' '}
                  <Link className="text-brand-green-dark underline" href="/commercial-solar">
                    solar for businesses
                  </Link>
                  )
                </li>
                <li>Systems that are not connected to the grid (off-grid)</li>
                <li>
                  Individual flats without their own roof. Housing societies can apply for common
                  areas instead (see{' '}
                  <Link className="text-brand-green-dark underline" href="/bulk-enquiry">
                    bulk enquiry
                  </Link>
                  )
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Source:{' '}
            <a
              className="text-brand-green-dark underline"
              href={MNRE_GUIDELINES_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              MNRE guidelines for PM Surya Ghar (CFA to residential consumers)
            </a>
            , clauses on additional components and non-metered grid-connected systems.
          </p>
        </section>

        {/* Steps */}
        <section>
          <BlockHeading
            label="How it works"
            text="Six steps from survey to subsidy. The green steps are done by Ecozynth for you; the grey ones are done by the government and BESCOM."
            title="We do the paperwork"
          />
          <Steps
            columns={3}
            steps={steps.map((step) => ({
              title: step.title,
              text: step.text,
              tag: step.us ? 'Ecozynth does this' : 'Government / BESCOM',
              muted: !step.us,
            }))}
          />
        </section>

        {/* Documents + FAQ */}
        <section className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <BlockHeading label="Keep these ready" title="Documents" />
            <CheckGrid items={documents} />
            <p className="mt-4 flex gap-2 text-sm text-muted">
              <Landmark aria-hidden className="mt-0.5 size-4 shrink-0" />
              Subsidy rules are set by the Government of India and can change. We confirm the exact
              amount for your home before you go ahead.
            </p>
          </div>
          <div>
            <BlockHeading label="Questions" title="Subsidy FAQ" />
            <Accordion items={faqs.map(({ q, a }) => ({ id: q, title: q, content: a }))} />
          </div>
        </section>

        {/* Call to action */}
        <section className="flex flex-col items-start gap-5 rounded-2xl bg-brand-green-dark p-8 text-surface sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-surface sm:text-3xl">
              Check your subsidy for free
            </h2>
            <p className="mt-2 max-w-xl text-surface/85">
              Book a free site survey. We tell you the right system size, the subsidy you get and
              what you will pay.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LeadFormButton
              className={buttonClasses({
                size: 'lg',
                className: 'bg-surface text-ink hover:bg-surface/90',
              })}
            >
              Book a free site survey
            </LeadFormButton>
            <Link
              className={buttonClasses({
                size: 'lg',
                variant: 'ghost',
                className: 'border border-surface/40 text-surface hover:bg-surface/10',
              })}
              href="/#savings-calculator"
            >
              Calculate my savings
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
