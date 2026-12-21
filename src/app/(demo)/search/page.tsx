import { Droplets, Search, Sun } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/ecozynth/blocks'
import { SearchBox } from '@/components/ecozynth/layout/SearchBox'
import { ProductGrid } from '@/components/ecozynth/ShopListing'
import { searchCatalog } from '@/lib/product-search'

export const metadata: Metadata = { title: 'Search products' }

const popular = ['Water softener', 'Shower filter', 'Tap filter', 'Solar kit', 'Inverter']

const chip =
  'inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[13px] lg:min-h-9 font-medium hover:border-brand-green-dark/50 hover:bg-brand-green-light'

/** Product search results. Only products are searched (not articles or pages). */
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const q = ((await searchParams).q ?? '').trim().slice(0, 100)
  const results = q ? await searchCatalog(q) : []

  return (
    <PageShell plain title={q ? `Results for “${q}”` : 'Search products'}>
      <SearchBox className="mb-4 max-w-xl" initialQuery={q} key={q} />

      {q && results.length ? (
        <>
          <p className="mb-6 text-muted" role="status">
            {results.length} {results.length === 1 ? 'product matches' : 'products match'}{' '}
            <strong className="text-ink">“{q}”</strong>
          </p>
          <ProductGrid products={results} wide />
        </>
      ) : (
        <div className="mt-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          {q ? (
            <>
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Search aria-hidden className="size-5 text-brand-green-dark" />
                No products found for “{q}”
              </h2>
              <p className="mt-1 text-muted">Check the spelling, or try a simpler word.</p>
            </>
          ) : (
            <h2 className="text-lg font-semibold">What are you looking for?</h2>
          )}
          <p className="mt-5 mb-2 text-sm font-medium">Popular searches</p>
          <ul className="flex flex-wrap gap-1.5">
            {popular.map((term) => (
              <li key={term}>
                <Link className={chip} href={`/search?q=${encodeURIComponent(term)}`}>
                  <Search aria-hidden className="size-3.5 text-brand-green-dark" />
                  {term}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-2 text-sm font-medium">Or browse all products</p>
          <div className="flex flex-wrap gap-1.5">
            <Link className={chip} href="/aqua">
              <Droplets aria-hidden className="size-4 text-aqua-ink" />
              Aqua products
            </Link>
            <Link className={chip} href="/solar">
              <Sun aria-hidden className="size-4 text-solar-ink" />
              Solar products
            </Link>
          </div>
        </div>
      )}
    </PageShell>
  )
}
