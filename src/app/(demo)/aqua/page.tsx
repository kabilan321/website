import { Package, ShowerHead, Wrench } from 'lucide-react'
import type { Metadata } from 'next'

import { PageShell } from '@/components/ecozynth/blocks'
import { ShopListing } from '@/components/ecozynth/ShopListing'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Aqua Shop' }

export default async function AquaShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>
}) {
  const [{ category, sort }, { products, categories }] = await Promise.all([
    searchParams,
    getShopData('aqua'),
  ])
  return (
    <PageShell
      plain
      description="Water softeners, shower, tap, tank and appliance filters, replacement cartridges and water testers, for softer water, healthier hair and skin, and longer-lasting appliances."
      title="Aqua products"
    >
      <Card className="mb-6 grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div>
          <h2 className="text-xl font-semibold sm:text-2xl">Softer water for your whole home</h2>
          <p className="mt-1 max-w-3xl text-muted">
            Hard water leaves white marks, dry skin and scale in geysers and machines. Pick a
            product below, or answer 3 quick questions and we will suggest the right one.
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
            {[
              { icon: ShowerHead, text: 'Shower and tap filters you can fit yourself' },
              { icon: Wrench, text: 'Softeners installed by our technicians' },
              { icon: Package, text: 'Replacement cartridges when you need them' },
            ].map(({ icon: ItemIcon, text }) => (
              <li className="flex gap-2" key={text}>
                <ItemIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-green-dark" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
          <ButtonLink href="/filter-guide">Which filter do I need?</ButtonLink>
          <ButtonLink href="/aqua-service" variant="outline">
            Book an installation
          </ButtonLink>
        </div>
      </Card>
      <ShopListing
        categories={categories}
        category={category}
        division="aqua"
        products={products}
        sort={sort}
      />
    </PageShell>
  )
}
