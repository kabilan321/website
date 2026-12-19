import type { Metadata } from 'next'

import { BlockTitle, PageShell, Steps, TileGrid, type TileItem } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { Card } from '@/components/ecozynth/ui/layout'

export const metadata: Metadata = { title: 'Bulk & Business Enquiry' }

const segmentItems: TileItem[] = [
  {
    title: 'Apartments & RWAs',
    text: 'Central softeners, overhead tank filters and common-area solar to cut maintenance bills.',
    icon: 'building',
  },
  {
    title: 'Hotels & resorts',
    text: 'Soft water for rooms, laundry and kitchens, plus rooftop solar to lower daytime power costs.',
    icon: 'shower',
  },
  {
    title: 'Hospitals & clinics',
    text: 'Dependable water treatment and solar with battery backup for critical daytime loads.',
    icon: 'shield',
  },
  {
    title: 'Schools & campuses',
    text: 'Safer water for hostels and kitchens, and large rooftops put to work generating power.',
    icon: 'home-solar',
  },
  {
    title: 'Offices',
    text: 'Tap and appliance filters for pantries, and on-grid solar to offset office electricity use.',
    icon: 'tap',
  },
  {
    title: 'Factories & industries',
    text: 'Softeners to protect boilers and cooling lines, and commercial solar sized to your load.',
    icon: 'factory',
  },
]

const segments = segmentItems.map((s) => s.title)

export default function BulkEnquiryPage() {
  return (
    <PageShell
      crumbs={[{ label: 'Bulk enquiry' }]}
      description="Water treatment and solar power for large projects, with project pricing and on-site support."
      title="Bulk & business enquiry"
    >
      <TileGrid items={segmentItems} />
      <BlockTitle>How we handle your project</BlockTitle>
      <Steps
        steps={[
          { title: 'Share your requirement', text: 'Tell us about the site, the number of units or the power load.' },
          { title: 'Site visit', text: 'Our team tests the water or surveys the roof to size the solution correctly.' },
          { title: 'Proposal', text: 'You receive an itemised proposal with project pricing and timelines.' },
          { title: 'Installation and support', text: 'We install, hand over and stay available for service and maintenance.' },
        ]}
      />
      <BlockTitle>Tell us about your project</BlockTitle>
      <Card className="p-4 sm:p-6">
        <DummyForm
          collection="bulk-enquiries"
          fields={[
            { name: 'organisation', label: 'Organisation name', type: 'text', required: true },
            { name: 'segment', label: 'Segment', type: 'select', required: true, options: [...segments, 'Other'] },
            { name: 'requirement', label: 'Requirement', type: 'radio', required: true, options: ['Aqua', 'Solar', 'Both'] },
            { name: 'quantity', label: 'Approx. quantity or kW', type: 'text' },
            { name: 'location', label: 'Location', type: 'text', required: true },
            { name: 'timeline', label: 'Timeline', type: 'select', options: ['This month', '1–3 months', '3–6 months', 'Later'] },
            { name: 'name', label: 'Contact name', type: 'name', required: true },
            { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true, full: true },
            { name: 'message', label: 'Message', type: 'textarea', check: 'longText' },
          ]}
          referencePrefix="BE"
          submitLabel="Send enquiry"
          successTitle="Enquiry received"
        />
      </Card>
    </PageShell>
  )
}
