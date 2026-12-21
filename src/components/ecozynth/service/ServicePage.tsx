import { CheckCircle2, Info } from 'lucide-react'
import Link from 'next/link'

import { PageShell } from '@/components/ecozynth/blocks'
import {
  BlockHeading,
  EnquiryIntro,
  EnquiryLayout,
  FORM_ID,
  FormCard,
  HighlightGrid,
  StepList,
  type Highlight,
  type Step,
} from '@/components/ecozynth/enquiry/EnquiryBlocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { cn } from '@/components/ecozynth/ui/cn'
import { CALLBACK_TIME } from '@/demo/config'
import type { SiteImage } from '@/demo/data/images'

export type ServicePlan = { name: string; tagline: string; includes: string[] }

/** A section only this service page has, shown as a two-column table. */
export type ServiceGuide = {
  label: string
  title: string
  text: string
  columns: [string, string]
  rows: { title: string; text: string }[]
}

export type ServicePageConfig = {
  /** "Aqua" or "Solar": used in labels so the admin lead shows which division it is for. */
  division: 'Aqua' | 'Solar'
  banner: { image: SiteImage; eyebrow: string; imagePosition?: string }
  title: string
  description: string
  intro: { title: string; text: string; points: string[]; whatsappText: string }
  /** Short line under the form title. */
  formText: string
  services: Highlight[]
  guide: ServiceGuide
  plansTitle: string
  plansText: string
  plans: ServicePlan[]
  steps: Step[]
  stepsTitle: string
  requestTypes: string[]
  /** Product names for the "Product" select. */
  products: string[]
  /** "softener or filter" / "solar system": used in the "other brands" note. */
  otherBrandsLabel: string
  referencePrefix: string
}

/** The plan shown as "Most chosen". */
const POPULAR_PLAN = 1

/** AMC plan cards: what each plan includes. No prices: the team shares them on the call. */
const PlanGrid = ({ plans }: { plans: ServicePlan[] }) => (
  <ul className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
    {plans.map((plan, index) => {
      const popular = index === POPULAR_PLAN
      return (
        <li
          className={cn(
            'flex flex-col rounded-[var(--radius-card)] border bg-surface p-5',
            popular ? 'border-brand-green-dark ring-1 ring-brand-green-dark' : 'border-line',
          )}
          key={plan.name}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            {popular ? (
              <span className="shrink-0 rounded-md bg-brand-green-light px-2 py-0.5 text-xs font-semibold text-brand-green-dark">
                Most chosen
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-sm text-muted">{plan.tagline}</p>
          <ul className="mt-4 flex flex-1 flex-col gap-2.5 border-t border-line pt-4">
            {plan.includes.map((item) => (
              <li className="flex gap-2.5 text-sm" key={item}>
                <CheckCircle2
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-brand-green-dark"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            className={buttonClasses({
              variant: popular ? 'primary' : 'outline',
              fullWidth: true,
              className: 'mt-5',
            })}
            href={`?plan=${encodeURIComponent(plan.name)}#${FORM_ID}`}
            scroll={false}
          >
            Choose this plan
          </Link>
        </li>
      )
    })}
  </ul>
)

/** The section only this page has (cartridge guide for Aqua, underperformance check for Solar). */
const GuideTable = ({ guide }: { guide: ServiceGuide }) => (
  <section>
    <BlockHeading label={guide.label} text={guide.text} title={guide.title} />
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-line">
      {/* Phones: each row stacks (title over text), like a list of small cards */}
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-alt max-sm:hidden">
          <tr>
            <th className="px-4 py-3 font-semibold" scope="col">
              {guide.columns[0]}
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              {guide.columns[1]}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {guide.rows.map((row) => (
            <tr className="align-top max-sm:block max-sm:py-3" key={row.title}>
              <th
                className="w-2/5 px-4 py-3 font-medium max-sm:block max-sm:w-full max-sm:py-0"
                scope="row"
              >
                {row.title}
              </th>
              <td className="px-4 py-3 text-muted max-sm:block max-sm:pt-1 max-sm:pb-0">
                {row.text}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
)

const GoodToKnow = ({ otherBrandsLabel }: { otherBrandsLabel: string }) => (
  <section>
    <BlockHeading label="Good to know" title="Before you book" />
    <ul className="grid gap-3 sm:grid-cols-2">
      {[
        <>Tell us your pincode. We confirm on the call that we cover your area.</>,
        <>
          Repairs on covered parts are free under warranty. See our{' '}
          <Link className="text-brand-green-dark underline" href="/policies/warranty-policy">
            warranty policy
          </Link>
          .
        </>,
        <>Have a {otherBrandsLabel} from another brand? Ask us whether we can service it.</>,
        <>We call you {CALLBACK_TIME} to confirm the visit.</>,
      ].map((item, i) => (
        <li
          className="flex gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4 text-sm"
          key={i}
        >
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-green-dark" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </section>
)

/** Shared layout for the Aqua and Solar service pages. Requests are saved as service leads in the admin. */
export const ServicePage = ({
  config,
  selectedPlan,
}: {
  config: ServicePageConfig
  /** Plan picked with "Choose this plan" (from ?plan=). */
  selectedPlan?: string
}) => {
  const { division } = config
  const plan = config.plans.some((p) => p.name === selectedPlan) ? selectedPlan : undefined
  return (
    <PageShell banner={config.banner} description={config.description} title={config.title}>
      <EnquiryLayout
        form={
          <FormCard
            text={config.formText}
            title={division === 'Aqua' ? 'Book an Aqua service' : 'Book a Solar service'}
          >
            <DummyForm
              className="sm:grid-cols-1"
              collection="service-requests"
              fields={[
                { name: 'name', label: 'Full name', type: 'name', required: true },
                { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
                {
                  name: 'type',
                  label: `${division} service needed`,
                  type: 'select',
                  required: true,
                  options: config.requestTypes,
                  defaultValue: plan ? 'AMC plan' : undefined,
                },
                {
                  name: 'product',
                  label: 'Product',
                  type: 'select',
                  required: true,
                  options: [...config.products, 'Other / not sure'],
                },
                {
                  name: 'issue',
                  label: 'Describe the issue',
                  type: 'textarea',
                  required: true,
                  check: 'longText',
                },
                {
                  name: 'photo',
                  label: 'Photo',
                  type: 'file',
                  hint: 'A photo of the product or the problem',
                },
                {
                  name: 'date',
                  label: 'Preferred date',
                  type: 'date',
                  required: true,
                  check: 'visitDate',
                },
                { name: 'address', label: 'Address', type: 'text', required: true },
                { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
                { name: 'orderId', label: 'Order ID or invoice number', type: 'text' },
                {
                  name: 'plan',
                  label: 'AMC plan',
                  type: 'select',
                  options: [...config.plans.map((p) => p.name), 'Not sure, please advise'],
                  hint: 'Only if you want an AMC plan',
                  defaultValue: plan,
                },
              ]}
              key={plan ?? 'none'}
              referencePrefix={config.referencePrefix}
              submitLabel="Book service"
              successText={`Our service team will call you ${CALLBACK_TIME} to confirm the visit. You can follow this request under My account > Service requests.`}
              successTitle="Service request received"
            />
          </FormCard>
        }
        intro={
          <EnquiryIntro
            cta="Book a service"
            label="Book in 2 minutes"
            points={config.intro.points}
            text={config.intro.text}
            title={config.intro.title}
            whatsappText={config.intro.whatsappText}
          />
        }
      >
        <section>
          <BlockHeading label="What we do" title="Our services" />
          <HighlightGrid items={config.services} />
        </section>
        <GuideTable guide={config.guide} />
        <section>
          <BlockHeading label="AMC plans" text={config.plansText} title={config.plansTitle} />
          <PlanGrid plans={config.plans} />
        </section>
        <section>
          <BlockHeading label="How it works" title={config.stepsTitle} />
          <StepList steps={config.steps} />
        </section>
        <GoodToKnow otherBrandsLabel={config.otherBrandsLabel} />
      </EnquiryLayout>
    </PageShell>
  )
}
