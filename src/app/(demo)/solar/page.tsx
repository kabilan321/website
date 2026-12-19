import type { Metadata } from 'next'

import { CheckList, PageShell } from '@/components/ecozynth/blocks'
import { ShopListing } from '@/components/ecozynth/ShopListing'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { SOLAR } from '@/demo/config'
import { formatINR } from '@/demo/format'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Solar Shop' }

export default async function SolarShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>
}) {
  const [{ category, sort }, { products, categories }] = await Promise.all([searchParams, getShopData('solar')])
  return (
    <PageShell
      crumbs={[{ label: 'Solar' }]}
      description="Rooftop solar for homes and businesses: on-grid and hybrid kits, inverters, panels and mounting, with a free site survey, professional installation and subsidy help for homes."
      title="Solar products"
    >
      <Card className="mb-6 grid gap-4 p-4 sm:p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="text-xl font-semibold sm:text-2xl">Cut your electricity bill with rooftop solar</h2>
          <p className="mt-1 text-muted">
            Electricity tariffs keep rising. With Ecozynth solar, your bills stay down for the 25-year life of the panels, and
            homes can claim a subsidy of up to {formatINR(SOLAR.SUBSIDY.cap)} under PM Surya Ghar: Muft Bijli Yojana.
          </p>
          <div className="mt-4">
            <CheckList
              items={[
                'Reduce your electricity bill by up to 90%',
                `Subsidy of up to ${formatINR(SOLAR.SUBSIDY.cap)} for homes`,
                'Export surplus electricity to the grid',
                'Quick and hassle-free installation',
                'Best-in-class after-sales support',
                'Easy instalments: zero-cost EMI, or 20% upfront + EMI*',
                'In-house certified installation teams and durable HDGI/aluminium structures',
              ]}
            />
          </div>
          <p className="mt-3 text-xs text-muted">*Terms and conditions apply.</p>
        </div>
        <ButtonLink href="/solar-subsidy" variant="outline">
          How the subsidy works
        </ButtonLink>
      </Card>
      <Card className="mb-6 flex flex-col gap-3 bg-solar-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium">Not sure what size you need? Estimate it from your electricity bill, or book a free site survey for an exact quote.</p>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/solar-calculator" size="sm">
            Solar calculator
          </ButtonLink>
          <ButtonLink href="/solar-quote" size="sm" variant="outline">
            Get a quote
          </ButtonLink>
        </div>
      </Card>
      <ShopListing categories={categories} category={category} division="solar" products={products} sort={sort} />
    </PageShell>
  )
}
