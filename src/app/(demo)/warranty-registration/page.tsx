import type { Metadata } from 'next'
import Link from 'next/link'

import { BlockTitle, CheckList, PageShell, Steps } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { Card } from '@/components/ecozynth/ui/layout'
import { products } from '@/demo/data/products'

export const metadata: Metadata = { title: 'Warranty Registration' }

export default function WarrantyRegistrationPage() {
  return (
    <PageShell
      crumbs={[{ label: 'Support' }, { label: 'Warranty registration' }]}
      description="Register your Ecozynth product to activate its warranty and make future service requests quicker."
      title="Warranty registration"
    >
      <Card className="mb-6 p-4 sm:p-6">
        <h2 className="mb-3 font-semibold">Keep these handy</h2>
        <CheckList
          items={[
            'Your invoice (PDF or a clear photo)',
            'The serial number from the product label or box',
            'Your purchase date and where you bought it',
            'The mobile number you want us to contact',
          ]}
        />
      </Card>
      <Card className="p-4 sm:p-6">
        <DummyForm
          collection="warranty-registrations"
          fields={[
            { name: 'product', label: 'Product', type: 'select', required: true, options: products.map((p) => p.name), full: true },
            { name: 'serial', label: 'Serial number', type: 'text', required: true, hint: 'Printed on the product label and the box' },
            { name: 'purchaseDate', label: 'Purchase date', type: 'date', required: true, check: 'pastDate' },
            { name: 'from', label: 'Purchased from', type: 'select', required: true, options: ['Ecozynth website', 'Dealer', 'Marketplace'] },
            { name: 'invoice', label: 'Invoice', type: 'file', hint: 'PDF, JPG or PNG, up to 5 MB' },
            { name: 'name', label: 'Full name', type: 'name', required: true },
            { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
          ]}
          referencePrefix="WR"
          submitLabel="Register warranty"
          successText="We will check your details and confirm your warranty by SMS and email. Keep this reference for your records."
          successTitle="Warranty registered"
        />
      </Card>
      <BlockTitle>What happens next</BlockTitle>
      <Steps
        steps={[
          { title: 'We verify your details', text: 'Our team checks the serial number against your invoice.' },
          { title: 'You get confirmation', text: 'We confirm your warranty by SMS and email.' },
          { title: 'It is saved to your account', text: 'Find it any time under My account > Warranties.' },
          { title: 'Service made simple', text: 'Quote your warranty ID when you raise a service request.' },
        ]}
      />
      <p className="mt-6 text-sm text-muted">
        For what is covered and for how long, read the{' '}
        <Link className="text-brand-green-dark underline" href="/policies/warranty-policy">
          warranty policy
        </Link>
        .
      </p>
    </PageShell>
  )
}
