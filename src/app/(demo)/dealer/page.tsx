import type { Metadata } from 'next'

import { BlockTitle, CheckList, PageShell, Steps, TileGrid } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { Card } from '@/components/ecozynth/ui/layout'

export const metadata: Metadata = { title: 'Become a Dealer' }

export default function DealerPage() {
  return (
    <PageShell
      crumbs={[{ label: 'Become a dealer' }]}
      description="Grow your business with water and solar products that customers need every day. Partner with Ecozynth in your city."
      title="Become a dealer / distributor"
    >
      <TileGrid
        items={[
          {
            title: 'Healthy margins',
            text: 'Attractive dealer pricing on Aqua and Solar products, with regular schemes on high-volume items.',
            icon: 'badge',
          },
          {
            title: 'Product and sales training',
            text: 'Hands-on training for you and your team on products, water testing, solar sizing and selling.',
            icon: 'wrench',
          },
          {
            title: 'Marketing support',
            text: 'Brochures, display material, social media creatives and co-branded promotions for your area.',
            icon: 'image',
          },
          {
            title: 'Lead sharing',
            text: 'Enquiries from customers in your territory, including solar site surveys, are passed on to you.',
            icon: 'user',
          },
          {
            title: 'Technical and after-sales support',
            text: 'A dedicated support line for installation help, troubleshooting, warranty claims and spares.',
            icon: 'headset',
          },
          {
            title: 'Reliable logistics',
            text: 'Planned dispatches and stock support, so you can promise delivery dates with confidence.',
            icon: 'truck',
          },
        ]}
      />
      <BlockTitle>How it works</BlockTitle>
      <Steps
        steps={[
          { title: 'Apply online', text: 'Fill in the short form below with your business details.' },
          { title: 'Discovery call', text: 'Our partner team calls you to understand your market and answer questions.' },
          { title: 'Agreement', text: 'We agree on territory, pricing and targets, and sign a simple dealer agreement.' },
          { title: 'Start selling', text: 'You receive training, display material and your first stock to begin.' },
        ]}
      />
      <BlockTitle>Requirements</BlockTitle>
      <CheckList
        items={[
          'A showroom, shop or office in your city',
          'Valid GST registration',
          'A small sales team or field staff',
          'Ability to install and service products, or a tie-up with local technicians',
          'Experience in plumbing, electricals, water or solar is a plus',
          'Commitment to honest selling and good customer service',
        ]}
      />
      <BlockTitle>Apply now</BlockTitle>
      <Card className="p-4 sm:p-6">
        <DummyForm
          collection="dealer-applications"
          fields={[
            { name: 'business', label: 'Business name', type: 'text', required: true },
            { name: 'contact', label: 'Contact person', type: 'name', required: true },
            { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'city', label: 'City', type: 'text', required: true },
            { name: 'state', label: 'State', type: 'state', required: true },
            { name: 'gstin', label: 'GSTIN', type: 'gstin' },
            { name: 'businessType', label: 'Business type', type: 'select', options: ['Retailer', 'Distributor', 'Installer', 'Other'], required: true },
            { name: 'interest', label: 'Product interest', type: 'radio', required: true, options: ['Aqua', 'Solar', 'Both'] },
            { name: 'message', label: 'Message', type: 'textarea', check: 'longText' },
          ]}
          referencePrefix="DL"
          submitLabel="Submit application"
          successTitle="Application received"
        />
      </Card>
    </PageShell>
  )
}
