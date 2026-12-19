import type { Metadata } from 'next'

import { BlockTitle, CheckList, Note, PageShell, Steps, TextSection } from '@/components/ecozynth/blocks'
import { Accordion } from '@/components/ecozynth/ui/Accordion'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { SOLAR } from '@/demo/config'
import { siteImages } from '@/demo/data/images'
import { formatINR } from '@/demo/format'

export const metadata: Metadata = {
  title: 'Solar Subsidy',
  description:
    'How the PM Surya Ghar: Muft Bijli Yojana rooftop solar subsidy works for homes in India: eligibility, subsidy amounts and how to apply.',
}

const { perKwFirstTwo, thirdKw, cap } = SOLAR.SUBSIDY

const table = [
  ['1 kW', perKwFirstTwo],
  ['2 kW', perKwFirstTwo * 2],
  ['3 kW and above', cap],
] as const

const applySteps = [
  {
    title: 'Register on the portal',
    text: 'Sign up on pmsuryaghar.gov.in with your state, electricity company (DISCOM), consumer number and mobile number.',
  },
  {
    title: 'Apply for rooftop solar',
    text: 'Log in with your consumer number and submit the rooftop solar application form.',
  },
  {
    title: 'DISCOM feasibility approval',
    text: 'Your electricity company checks the connection and approves the application before installation starts.',
  },
  {
    title: 'Install with a registered vendor',
    text: 'A vendor registered for the scheme in your DISCOM area installs the system and submits the plant details.',
  },
  {
    title: 'Net meter and inspection',
    text: 'The DISCOM installs the net meter, inspects the system and a commissioning certificate is issued on the portal.',
  },
  {
    title: 'Subsidy credited',
    text: 'You add your bank details on the portal and the central subsidy is paid directly into your bank account.',
  },
]

const faqs = [
  {
    q: 'How long does the subsidy take?',
    a: 'The subsidy is released after your system is commissioned and you have submitted your bank details on the portal. The total time depends mainly on how quickly your DISCOM approves the application, installs the net meter and completes the inspection. Ecozynth tracks each step for you and tells you if anything is pending.',
  },
  {
    q: 'Can businesses apply?',
    a: 'No. PM Surya Ghar is a residential scheme for homes. Shops, offices, factories and other commercial properties are not covered by this subsidy. Businesses can still save a lot with rooftop solar, and we are happy to prepare a commercial quote.',
  },
  {
    q: 'Is the subsidy paid to me directly?',
    a: 'Yes. The central subsidy is credited directly to the bank account you register on the national portal. It is not deducted by the vendor, so you pay for the system first and receive the subsidy after commissioning.',
  },
  {
    q: 'I have already taken a solar subsidy before. Can I apply again?',
    a: 'Generally no. The scheme is meant for households that have not already received a central subsidy for rooftop solar. If you are unsure about your case, share your details with us and we will help you check.',
  },
  {
    q: 'Does Ecozynth help with the application?',
    a: 'Yes. We help you register on the portal, prepare your documents, install the system, coordinate the net meter and inspection with your DISCOM, and guide you until the subsidy is credited.',
  },
]

export default function SolarSubsidyPage() {
  return (
    <PageShell
      crumbs={[{ label: 'Solar', href: '/solar' }, { label: 'Solar subsidy' }]}
      description="Rooftop solar for your home costs less with the central government subsidy. Here is how it works and how Ecozynth helps you claim it."
      title="Solar subsidy information"
    >
      <Note>
        Subsidy amounts and rules are set by the Government of India and can change. The figures below are the current
        central subsidy for homes. Ecozynth will confirm your eligibility and the exact amount before you go ahead.
      </Note>
      <TextSection
        photo={siteImages.subsidy}
        paragraphs={[
          'PM Surya Ghar: Muft Bijli Yojana is the Government of India’s scheme to help households install rooftop solar. It gives homeowners a one-time central subsidy that lowers the cost of a grid-connected solar system.',
          'Your system produces electricity during the day for your home. With a net meter, extra units go back to the grid and are adjusted against your electricity bill, so you pay less every month.',
          'Applications are made on the national portal, pmsuryaghar.gov.in, and the subsidy is paid directly into your bank account once the system is installed and commissioned.',
        ]}
        title="Overview"
        tone="solar"
      />
      <BlockTitle>Who is eligible</BlockTitle>
      <CheckList
        items={[
          'Residential homes in India (individual households)',
          'You own the house and have a roof suitable for solar panels',
          'A valid electricity connection in your name at that address',
          'No central subsidy already taken for rooftop solar',
        ]}
      />
      <p className="mt-4 text-sm text-muted">
        Shops, offices, factories and other commercial properties are not covered by this residential subsidy.
      </p>
      <BlockTitle>Subsidy by system size</BlockTitle>
      <p className="mb-4 text-muted">
        The central subsidy is {formatINR(perKwFirstTwo)} per kW for the first 2 kW and {formatINR(thirdKw)} for the 3rd kW,
        up to a maximum of {formatINR(cap)} per home.
      </p>
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line">
        <table className="w-full text-sm">
          <thead className="bg-surface-alt text-left text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">System size</th>
              <th className="px-4 py-3 font-medium">Central subsidy</th>
            </tr>
          </thead>
          <tbody>
            {table.map(([size, amount]) => (
              <tr className="border-t border-line" key={size}>
                <td className="px-4 py-3">{size}</td>
                <td className="px-4 py-3">{formatINR(amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <BlockTitle>How to apply</BlockTitle>
      <Steps steps={applySteps} />
      <BlockTitle>Documents required</BlockTitle>
      <CheckList
        items={[
          'Recent electricity bill (for your consumer number)',
          'Aadhaar card or other photo ID',
          'Proof of house ownership',
          'Bank account details (cancelled cheque or passbook)',
        ]}
      />
      <p className="mt-4 text-sm text-muted">The exact list can vary slightly by state and DISCOM. We will tell you what is needed for your address.</p>
      <BlockTitle>FAQ</BlockTitle>
      <Accordion items={faqs.map(({ q, a }) => ({ id: q, title: q, content: a }))} />
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/solar-calculator">Try the calculator</ButtonLink>
        <ButtonLink href="/solar-quote" variant="outline">
          Get a quote
        </ButtonLink>
      </div>
    </PageShell>
  )
}
