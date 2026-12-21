import { CheckCircle2 } from 'lucide-react'
import type { Metadata } from 'next'

import { PageShell } from '@/components/ecozynth/blocks'
import { InstallationClips } from '@/components/ecozynth/InstallationClips'
import { ShopListing } from '@/components/ecozynth/ShopListing'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { EMI_NOTE, SOLAR } from '@/demo/config'
import { installationClips } from '@/demo/data/installation-clips'
import { formatINR } from '@/demo/format'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Solar Shop' }

export default async function SolarShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>
}) {
  const [{ category, sort }, { products, categories }] = await Promise.all([
    searchParams,
    getShopData('solar'),
  ])
  return (
    <PageShell
      plain
      description="Rooftop solar for homes and businesses: on-grid and hybrid kits, inverters, panels and mounting, with a free site survey, professional installation and subsidy help for homes."
      title="Solar products"
    >
      <Card className="mb-6 grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div>
          <h2 className="text-xl font-semibold sm:text-2xl">
            Cut your electricity bill with rooftop solar
          </h2>
          <p className="mt-1 max-w-3xl text-muted">
            Homes can claim up to {formatINR(SOLAR.SUBSIDY.cap)} back under PM Surya Ghar: Muft
            Bijli Yojana. Not sure what size you need? Estimate it from your bill, or book a free
            site survey for an exact quote.
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {[
              'Bills can drop by up to 90% with net metering',
              'Extra power you make is credited to your bill',
              'Designed and installed by our own team',
              EMI_NOTE,
            ].map((item) => (
              <li className="flex gap-2" key={item}>
                <CheckCircle2
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-brand-green-dark"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
          <ButtonLink href="/#savings-calculator">Check your savings</ButtonLink>
          <ButtonLink href="/solar-quote" variant="outline">
            Book a free site survey
          </ButtonLink>
          <ButtonLink href="/solar-subsidy" variant="ghost">
            How the subsidy works
          </ButtonLink>
        </div>
      </Card>
      <ShopListing
        categories={categories}
        category={category}
        division="solar"
        products={products}
        sort={sort}
      />
      <InstallationClips
        clips={installationClips}
        intro="Real rooftop systems installed by the Ecozynth team. Tap a clip to play."
      />
    </PageShell>
  )
}
