import type { Metadata } from 'next'

import { BlockTitle, PageShell } from '@/components/ecozynth/blocks'
import { ProductGrid } from '@/components/ecozynth/ShopListing'
import { SolarCalculatorDemo } from '@/components/ecozynth/SolarCalculatorDemo'
import { solarProducts } from '@/demo/data/products'
import { getSolarValues } from '@/lib/solar-settings'

export const metadata: Metadata = { title: 'Solar Savings Calculator' }

export default async function SolarCalculatorPage() {
  const values = await getSolarValues()
  return (
    <PageShell
      crumbs={[{ label: 'Solar', href: '/solar' }, { label: 'Solar calculator' }]}
      description="Move the slider to your average monthly electricity bill to see a suggested system size, the estimated cost after subsidy and how much you could save. Your exact figures are confirmed after a free site survey."
      title="Solar savings calculator"
    >
      <SolarCalculatorDemo values={values} />
      <BlockTitle>Recommended kits</BlockTitle>
      <ProductGrid products={solarProducts.filter((p) => p.requiresSurvey).slice(0, 4)} />
    </PageShell>
  )
}
