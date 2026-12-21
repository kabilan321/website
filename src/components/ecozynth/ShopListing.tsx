import { LayoutGrid } from 'lucide-react'
import Link from 'next/link'

import type { Category, Division, IconName, Product } from '@/demo/data/types'

import { Icon } from './icons'
import { ProductCard } from './ProductCard'
import { cn } from './ui/cn'

export const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'newest', label: 'Newest' },
] as const

export const sortProducts = (list: Product[], sort: string): Product[] => {
  const sorted = [...list]
  if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
  else if (sort === 'newest') sorted.sort((a, b) => b.addedOn.localeCompare(a.addedOn))
  else sorted.sort((a, b) => a.featuredRank - b.featuredRank)
  return sorted
}

/** Responsive product grid: 2 columns mobile, 3 tablet, 4 desktop (5 on wide screens when `wide`). */
export const ProductGrid = ({
  products,
  wide = false,
  showDivision = true,
}: {
  products: Product[]
  wide?: boolean
  showDivision?: boolean
}) => (
  <ul
    className={cn(
      'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4',
      wide && 'xl:grid-cols-5',
    )}
  >
    {products.map((product) => (
      <li key={product.id}>
        <ProductCard product={product} showDivision={showDivision} />
      </li>
    ))}
  </ul>
)

/** Icons by category name, used when a category only has the plain division icon. */
const ICON_BY_NAME: [RegExp, IconName][] = [
  // Aqua
  [/shower/i, 'shower'],
  [/tap|faucet/i, 'tap'],
  [/tank/i, 'tank'],
  [/cartridge|refill|resin|media/i, 'cartridge'],
  [/test/i, 'tester'],
  [/washing|appliance|geyser|dishwasher/i, 'appliance'],
  [/conditioner|whole|independent house|apartment/i, 'building'],
  [/softener/i, 'softener'],
  [/heater|heat pump/i, 'sun'],
  // Solar
  [/amc|service/i, 'wrench'],
  [/plan/i, 'shield'],
  [/power pack|off-grid|hybrid|battery/i, 'battery'],
  [/commercial|business|industr/i, 'factory'],
  [/residential|home/i, 'home-solar'],
  [/inverter/i, 'inverter'],
  [/cable|connector|mc4/i, 'cable'],
  [/acdb|dcdb|earthing|arrester/i, 'shield'],
  [/clamp|bolt|bos|structure|mount/i, 'accessory'],
  [/kit|panel|on-grid|on grid/i, 'panel'],
]

const chipIcon = (c: Category): IconName =>
  c.icon === 'sun' || c.icon === 'droplet'
    ? (ICON_BY_NAME.find(([pattern]) => pattern.test(c.name))?.[1] ?? c.icon)
    : c.icon

/** Service and AMC plans are booked on /solar-service, not bought from the shop grid. */
const isServicePlan = (c: Category) =>
  /amc|service|annual plan|half year plan|\bplan\b/i.test(c.name)

/** Tidy admin category names for display: "5KW On grid Solar Kit" -> "5 kW On-grid Solar Kit". */
const tidyName = (name: string) =>
  name
    .replace(/(\d+(?:\.\d+)?)\s*kw\b/gi, '$1 kW')
    .replace(/\bon[\s-]?grid\b/gi, 'On-grid')
    .replace(/\boff[\s-]?grid\b/gi, 'Off-grid')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Chips worth showing: categories that have products (plus the one being viewed), without
 * service plans, and only once per name (the admin has some duplicates).
 */
const visibleCategories = (categories: Category[], products: Product[], current?: string) => {
  const counts = new Map<string, number>()
  for (const p of products) counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
  const seen = new Set<string>()
  return categories.filter((c) => {
    if (c.slug !== current && (!counts.get(c.slug) || isServicePlan(c))) return false
    const key = tidyName(c.name).toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const chip = (active: boolean) =>
  cn(
    'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] lg:min-h-9 font-medium whitespace-nowrap transition-colors [&_svg]:size-4 [&_svg]:shrink-0',
    active
      ? 'border-brand-green-dark bg-brand-green-dark text-surface'
      : 'border-line bg-surface text-ink hover:border-brand-green-dark/50 hover:bg-brand-green-light [&_svg]:text-brand-green-dark',
  )

/**
 * Category chips + sort links + grid. State lives in the URL (?category=&sort=).
 * Products and categories come in through props (Medusa or demo data).
 */
export const ShopListing = ({
  division,
  products,
  categories,
  category,
  sort,
}: {
  division: Division
  products: Product[]
  categories: Category[]
  category?: string
  sort?: string
}) => {
  const base = `/${division}`
  const activeSort = SORTS.some((s) => s.value === sort) ? (sort as string) : 'featured'
  const list = sortProducts(
    products.filter((p) => !category || p.category === category),
    activeSort,
  )
  const href = (next: { category?: string; sort?: string }) => {
    const params = new URLSearchParams()
    const c = 'category' in next ? next.category : category
    const s = 'sort' in next ? next.sort : activeSort
    if (c) params.set('category', c)
    if (s && s !== 'featured') params.set('sort', s)
    const query = params.toString()
    return query ? `${base}?${query}` : base
  }

  return (
    <div>
      <nav
        aria-label="Categories"
        className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <Link
          aria-current={!category ? 'page' : undefined}
          className={chip(!category)}
          href={href({ category: undefined })}
        >
          <LayoutGrid aria-hidden />
          All
        </Link>
        {visibleCategories(categories, products, category).map((c) => (
          <Link
            aria-current={category === c.slug ? 'page' : undefined}
            className={chip(category === c.slug)}
            href={href({ category: c.slug })}
            key={c.slug}
          >
            <Icon aria-hidden name={chipIcon(c)} />
            {tidyName(c.name)}
          </Link>
        ))}
      </nav>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
        <p className="text-sm text-muted" role="status">
          {list.length} {list.length === 1 ? 'product' : 'products'}
        </p>
        <div className="flex flex-wrap items-center gap-1 text-sm">
          <span className="text-muted">Sort:</span>
          {SORTS.map((s) => (
            <Link
              aria-current={activeSort === s.value ? 'true' : undefined}
              className={cn(
                'inline-flex min-h-11 items-center rounded-[var(--radius-ui)] px-2 hover:bg-surface-hover',
                activeSort === s.value && 'font-semibold text-brand-green-dark',
              )}
              href={href({ sort: s.value })}
              key={s.value}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {list.length ? (
        <ProductGrid products={list} showDivision={false} wide />
      ) : (
        <div className="rounded-[var(--radius-card)] border border-line p-8 text-center">
          <p className="font-medium">
            {category ? 'No products in this category yet.' : 'No products yet.'}
          </p>
          {category ? (
            <Link
              className="mt-2 inline-flex min-h-11 items-center text-brand-green-dark underline"
              href={base}
            >
              Clear filters
            </Link>
          ) : null}
        </div>
      )}
    </div>
  )
}
