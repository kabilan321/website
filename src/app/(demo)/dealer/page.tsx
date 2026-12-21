import { BadgePercent, GraduationCap, Headset, Megaphone, Truck, Users } from 'lucide-react'
import type { Metadata } from 'next'

import { PageShell } from '@/components/ecozynth/blocks'
import {
  BlockHeading,
  CheckGrid,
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
  title: 'Become a Dealer',
  description:
    'Partner with Ecozynth to sell water softeners, filters and rooftop solar in your city.',
}

const benefits: Highlight[] = [
  {
    icon: BadgePercent,
    title: 'Good dealer margins',
    text: 'Dealer pricing on the full Aqua and Solar range, with schemes on fast-moving items.',
  },
  {
    icon: GraduationCap,
    title: 'Training for your team',
    text: 'Learn the products, water testing, solar sizing and how to sell them.',
  },
  {
    icon: Users,
    title: 'Leads in your area',
    text: 'Customer enquiries from your territory, including solar site surveys, are passed to you.',
  },
  {
    icon: Megaphone,
    title: 'Marketing support',
    text: 'Brochures, display material and social media posts with your shop name.',
  },
  {
    icon: Headset,
    title: 'Technical support',
    text: 'A support line for installation help, warranty claims and spare parts.',
  },
  {
    icon: Truck,
    title: 'Planned deliveries',
    text: 'Regular dispatches and stock support, so you can promise delivery dates.',
  },
]

const steps = [
  {
    title: 'Apply',
    text: 'Fill in the short form with your business details. It takes about 2 minutes.',
  },
  {
    title: 'Call with our partner team',
    text: 'We call you to understand your market and answer your questions.',
  },
  {
    title: 'Sign the agreement',
    text: 'We agree on your area, pricing and targets in a simple dealer agreement.',
  },
  { title: 'Start selling', text: 'You get training, display material and your first stock.' },
]

const requirements = [
  'A shop, showroom or office in your city',
  'A valid GST registration',
  'A small sales or field team',
  'Your own technicians, or a tie-up with local installers',
  'Experience in plumbing, electricals, water or solar (a plus)',
  'Honest selling and good customer service',
]

export default function DealerPage() {
  return (
    <PageShell
      banner={{
        image: siteImages.bannerDealer,
        eyebrow: 'Partner with Ecozynth',
        imagePosition: 'object-[60%_center]',
      }}
      description="Sell water and solar products that every home needs, with our training and support behind you."
      title="Become a dealer"
    >
      <EnquiryLayout
        form={
          <FormCard
            text="Tell us about your business. Our partner team will call you to discuss the next steps."
            title="Apply to become a dealer"
          >
            <DummyForm
              className="sm:grid-cols-1"
              collection="dealer-applications"
              fields={[
                { name: 'business', label: 'Business name', type: 'text', required: true },
                { name: 'contact', label: 'Your name', type: 'name', required: true },
                { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'city', label: 'City', type: 'text', required: true },
                { name: 'state', label: 'State', type: 'state', required: true },
                {
                  name: 'businessType',
                  label: 'Business type',
                  type: 'select',
                  options: ['Retailer', 'Distributor', 'Installer', 'Other'],
                  required: true,
                },
                {
                  name: 'interest',
                  label: 'Products you want to sell',
                  type: 'radio',
                  required: true,
                  options: ['Aqua', 'Solar', 'Both'],
                },
                { name: 'gstin', label: 'GSTIN', type: 'gstin' },
                {
                  name: 'message',
                  label: 'Anything else?',
                  type: 'textarea',
                  check: 'longText',
                },
              ]}
              referencePrefix="DL"
              submitLabel="Submit application"
              successText="Thank you. Our partner team will call you to talk about the next steps."
              successTitle="Application received"
            />
          </FormCard>
        }
        intro={
          <EnquiryIntro
            cta="Apply now"
            label="Grow with Ecozynth"
            points={['Aqua + Solar range', 'Training included', 'Leads in your area']}
            text="Ecozynth partners with leading brands to sell and install water softeners, filters and rooftop solar for homes and businesses. Join us to offer them in your city."
            title="Grow your business with water and solar"
            whatsappText="Hi Ecozynth, I would like to become a dealer."
          />
        }
      >
        <section>
          <BlockHeading label="Why partner with us" title="What you get" />
          <HighlightGrid items={benefits} />
        </section>
        <section>
          <BlockHeading label="How it works" title="Four simple steps" />
          <StepList steps={steps} />
        </section>
        <section>
          <BlockHeading label="Who can apply" title="What we look for" />
          <CheckGrid items={requirements} />
        </section>
      </EnquiryLayout>
    </PageShell>
  )
}
