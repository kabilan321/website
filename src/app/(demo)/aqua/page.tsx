import type { Metadata } from 'next'

import { PageShell } from '@/components/ecozynth/blocks'
import { ShopListing } from '@/components/ecozynth/ShopListing'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Aqua Shop' }

export default async function AquaShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>
}) {
  const [{ category, sort }, { products, categories }] = await Promise.all([searchParams, getShopData('aqua')])
  return (
    <PageShell
      crumbs={[{ label: 'Aqua' }]}
      description="Water softeners, shower, tap, tank and appliance filters, replacement cartridges and water testers, for softer water, healthier hair and skin, and longer-lasting appliances."
      title="Aqua products"
    >
      <ShopListing categories={categories} category={category} division="aqua" products={products} sort={sort} />
    </PageShell>
  )
}
