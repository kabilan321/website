import {
  Briefcase,
  Building2,
  Droplets,
  Factory,
  GraduationCap,
  Hospital,
  Hotel,
  Sun,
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
import { siteImages } from '@/demo/data/images'

export const metadata: Metadata = {
  title: 'Bulk & Business Enquiry',
  description:
    'Water treatment and rooftop solar for apartments, hotels, hospitals, schools, offices and factories.',
}

const segments: Highlight[] = [
  {
    icon: Building2,
    title: 'Apartments & RWAs',
    text: 'Central softeners, tank filters and common-area solar to cut maintenance bills.',
  },
  {
    icon: Hotel,
    title: 'Hotels & resorts',
    text: 'Soft water for rooms, laundry and kitchens, and solar to lower daytime power costs.',
  },
  {
    icon: Hospital,
    title: 'Hospitals & clinics',
    text: 'Reliable water treatment, and solar with battery backup for important loads.',
  },
  {
    icon: GraduationCap,
    title: 'Schools & colleges',
    text: 'Safer water for hostels and kitchens, and large roofs put to work making power.',
  },
  {
    icon: Briefcase,
    title: 'Offices',
    text: 'Filters for pantries, and on-grid solar to offset daytime electricity use.',
  },
  {
    icon: Factory,
    title: 'Factories',
    text: 'Softeners that protect boilers and cooling lines, and solar sized to your load.',
  },
]

const offers: Highlight[] = [
  {
    icon: Droplets,
    title: 'Aqua for large sites',
    text: 'Central water softeners, tank and pipeline filters, and appliance protection, sized after a water test.',
  },
  {
    icon: Sun,
    title: 'Solar for businesses',
    text: 'On-grid and hybrid rooftop plants with net metering, designed after a roof and load survey.',
  },
]

const steps = [
  {
    title: 'Share your requirement',
    text: 'Tell us about your site, the number of units or your power use.',
  },
  {
    title: 'Free site visit',
    text: 'Our team tests the water or surveys the roof to size the solution correctly.',
  },
  {
    title: 'Clear proposal',
    text: 'You get an itemised quote with project pricing and timelines.',
  },
  {
    title: 'Installation and support',
    text: 'We install, hand over and stay with you for service and maintenance.',
  },
]

export default function BulkEnquiryPage() {
  return (
    <PageShell
      banner={{ image: siteImages.bannerBulk, eyebrow: 'Projects for businesses and communities' }}
      description="Water treatment and rooftop solar for large sites, with project pricing and on-site support."
      title="Bulk & business enquiry"
    >
      <EnquiryLayout
        form={
          <FormCard
            text="Share a few details and our projects team will call you to plan a site visit."
            title="Tell us about your project"
          >
            <DummyForm
              className="sm:grid-cols-1"
              collection="bulk-enquiries"
              fields={[
                { name: 'organisation', label: 'Organisation name', type: 'text', required: true },
                {
                  name: 'segment',
                  label: 'Type of site',
                  type: 'select',
                  required: true,
                  options: [...segments.map((s) => s.title), 'Other'],
                },
                {
                  name: 'requirement',
                  label: 'What do you need?',
                  type: 'radio',
                  required: true,
                  options: ['Aqua', 'Solar', 'Both'],
                },
                { name: 'quantity', label: 'Approx. quantity or kW', type: 'text' },
                { name: 'location', label: 'Site location (city)', type: 'text', required: true },
                {
                  name: 'timeline',
                  label: 'When do you need it?',
                  type: 'select',
                  options: ['This month', '1–3 months', '3–6 months', 'Later'],
                },
                { name: 'name', label: 'Your name', type: 'name', required: true },
                { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                {
                  name: 'message',
                  label: 'Anything else?',
                  type: 'textarea',
                  check: 'longText',
                },
              ]}
              referencePrefix="BE"
              submitLabel="Send enquiry"
              successText="Thank you. Our projects team will call you to plan a site visit."
              successTitle="Enquiry received"
            />
          </FormCard>
        }
        intro={
          <EnquiryIntro
            cta="Send an enquiry"
            label="One partner for every site"
            points={['Project pricing', 'Free site visit', 'One team for install and service']}
            text="From apartment blocks to factories, we design, install and service water treatment and rooftop solar for large sites."
            title="Water and solar for large sites"
            whatsappText="Hi Ecozynth, I have a bulk / business enquiry."
          />
        }
      >
        <section>
          <BlockHeading label="What we do" title="Aqua and Solar for projects" />
          <HighlightGrid items={offers} />
        </section>
        <section>
          <BlockHeading label="Who we work with" title="Built for every kind of site" />
          <HighlightGrid items={segments} />
        </section>
        <section>
          <BlockHeading label="How it works" title="From enquiry to installation" />
          <StepList steps={steps} />
        </section>
      </EnquiryLayout>
    </PageShell>
  )
}
