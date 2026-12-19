import type { Metadata } from 'next'

import { BlockTitle, PageShell } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { Card } from '@/components/ecozynth/ui/layout'
import { products } from '@/demo/data/products'
import { formatINR } from '@/demo/format'

export const metadata: Metadata = { title: 'Service / AMC Request' }

const plans = [
  { name: 'Basic AMC', price: 1499, text: '1 service visit a year with cleaning and a full performance check.' },
  { name: 'Standard AMC', price: 2999, text: '2 service visits a year plus one replacement cartridge.' },
  { name: 'Premium AMC', price: 4999, text: '4 service visits a year, all replacement parts and priority support.' },
]

export default function ServiceRequestPage() {
  return (
    <PageShell
      crumbs={[{ label: 'Support' }, { label: 'Service request' }]}
      description="Book an installation, repair, cartridge replacement or solar maintenance visit, or sign up for an AMC plan."
      title="Service / AMC request"
    >
      <h2 className="mb-2 text-xl font-semibold sm:text-2xl">AMC plans</h2>
      <p className="mb-4 text-muted">
        An Annual Maintenance Contract keeps your product working at its best with scheduled visits, cleaning and checks,
        and priority support whenever you need us.
      </p>
      <ul className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <li key={plan.name}>
            <Card className="h-full p-4">
              <h3 className="font-semibold">{plan.name}</h3>
              <p className="mt-1 text-2xl font-semibold">
                {formatINR(plan.price)}
                <span className="text-sm font-normal text-muted"> / year</span>
              </p>
              <p className="mt-2 text-sm text-muted">{plan.text}</p>
            </Card>
          </li>
        ))}
      </ul>
      <BlockTitle>Raise a request</BlockTitle>
      <p className="mb-4 text-muted">
        Add your order or warranty ID if you have one, and attach a photo of the issue so our technician comes prepared.
        We will call you to confirm the visit time.
      </p>
      <Card className="p-4 sm:p-6">
        <DummyForm
          collection="service-requests"
          fields={[
            { name: 'type', label: 'Request type', type: 'select', required: true, options: ['Installation', 'Repair', 'AMC', 'Cartridge replacement', 'Solar maintenance'] },
            { name: 'product', label: 'Product', type: 'select', required: true, options: products.map((p) => p.name) },
            { name: 'orderId', label: 'Order ID or warranty ID', type: 'text' },
            { name: 'date', label: 'Preferred date', type: 'date', required: true, check: 'visitDate' },
            { name: 'issue', label: 'Describe the issue', type: 'textarea', required: true, check: 'longText' },
            { name: 'photo', label: 'Photo', type: 'file', hint: 'Optional: a photo of the product or the problem' },
            { name: 'address', label: 'Address', type: 'text', required: true, full: true },
            { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
            { name: 'name', label: 'Full name', type: 'name', required: true },
            { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
          ]}
          referencePrefix="SR"
          submitLabel="Submit request"
          successText="Our service team will call you to confirm the visit. You can follow this request under My account > Service requests."
          successTitle="Service request created"
        />
      </Card>
    </PageShell>
  )
}
