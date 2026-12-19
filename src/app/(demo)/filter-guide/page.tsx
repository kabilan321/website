import type { Metadata } from 'next'
import Link from 'next/link'

import { BlockTitle, PageShell, TextSection, TileGrid, type TileItem } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { ProductGrid } from '@/components/ecozynth/ShopListing'
import { Card } from '@/components/ecozynth/ui/layout'
import { getProduct } from '@/demo/data/products'
import type { Product } from '@/demo/data/types'

export const metadata: Metadata = { title: 'Which Filter Do I Need?' }

const byProblem: TileItem[] = [
  {
    title: 'Hard water and white scaling',
    text: 'White marks on taps, tiles and buckets, and soap that does not lather, are signs of hard water. A water softener treats the whole house; for one bathroom or appliance, a point-of-use filter is a lower-cost start.',
    icon: 'softener',
    tone: 'aqua',
    href: '/product/ez-soft-pro-whole-house-softener',
  },
  {
    title: 'Hair fall and dry skin',
    text: 'Chlorine in municipal water and hardness in borewell water can leave hair rough and skin dry after a bath. A shower filter treats the water right where you use it and fits most standard shower arms.',
    icon: 'shower',
    tone: 'aqua',
    href: '/product/shower-pure-15',
  },
  {
    title: 'Dirt and sediment from the tank',
    text: 'Sand, rust and silt settle in overhead and sump tanks, especially with tanker or borewell supply. A tank filter at the tank outlet stops sediment before it reaches every tap in the house.',
    icon: 'tank',
    tone: 'aqua',
    href: '/product/tank-guard-1000',
  },
  {
    title: 'Scaling in appliances',
    text: 'Hard water builds scale inside washing machines and geysers, which reduces efficiency and shortens their life. An appliance filter on the inlet helps protect them.',
    icon: 'appliance',
    tone: 'aqua',
    href: '/product/wash-guard-washing-machine-filter',
  },
]

export default function FilterGuidePage() {
  const recommended = ['shower-pure-15', 'ez-soft-pro-whole-house-softener', 'wash-guard-washing-machine-filter']
    .map(getProduct)
    .filter((p): p is Product => Boolean(p))

  return (
    <PageShell
      crumbs={[{ label: 'Aqua', href: '/aqua' }, { label: 'Filter guide' }]}
      description="The right filter depends on your water source and the problem you want to fix. Answer five quick questions and we will suggest products that suit your home."
      title="Which filter do I need?"
    >
      <Card className="p-4 sm:p-6">
        <DummyForm
          fields={[
            { name: 'property', label: '1. Property type', type: 'radio', required: true, options: ['Apartment', 'Independent house', 'Villa', 'Office'] },
            { name: 'source', label: '2. Water source', type: 'radio', required: true, options: ['Borewell', 'Municipal', 'Tanker', 'Mixed'] },
            { name: 'problem', label: '3. Main problem', type: 'radio', required: true, options: ['Hair fall / dry skin', 'Scaling', 'Bad taste', 'Not sure'] },
            { name: 'where', label: '4. Where do you need it?', type: 'radio', required: true, options: ['Whole house', 'Bathroom', 'Kitchen', 'Appliances'] },
            { name: 'budget', label: '5. Budget', type: 'radio', required: true, options: ['Under ₹2,000', '₹2,000–₹10,000', '₹10,000–₹25,000', 'Above ₹25,000'] },
          ]}
          submitLabel="Show my recommendation"
          successText="Based on your answers, here are the products we suggest. If you are still unsure, a water test will tell you exactly what is in your water."
          successTitle="Your recommendation is ready"
        />
      </Card>
      <BlockTitle>Recommended for you (example)</BlockTitle>
      <ProductGrid products={recommended} />
      <BlockTitle>Choose by problem</BlockTitle>
      <TileGrid columns={2} items={byProblem} />
      <TextSection
        paragraphs={[
          'Borewell water usually comes from underground and is often high in hardness (calcium and magnesium) and dissolved salts. This is what causes heavy scaling, so a water softener or anti-scale filter is usually the most useful choice.',
          'Municipal water is treated with chlorine to make it safe to supply. It is often less hard than borewell water, but the chlorine can dry out hair and skin, so a shower filter is a good first step.',
          'Tanker or mixed supply can change from week to week and often carries sediment. A tank filter plus a point-of-use filter covers most homes. If you are not sure what your water contains, a simple TDS and hardness test is the best place to start.',
        ]}
        title="Borewell or municipal water?"
      />
      <p className="mt-6 text-muted">
        Not sure?{' '}
        <Link className="text-brand-green-dark underline" href="/water-test">
          Book a free water test
        </Link>
      </p>
    </PageShell>
  )
}
