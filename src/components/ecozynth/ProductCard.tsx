import Link from 'next/link'

import { getCategory } from '@/demo/data/categories'
import type { Product } from '@/demo/data/types'

import { AddToCartButton } from './AddToCartButton'
import { BookSurveyButton } from './leads/BookSurveyButton'
import { ProductCardActions } from './ProductCardActions'
import { ProductImage } from './ProductImage'
import { kitKw, needsSiteSurvey } from './solar-kit'
import { Badge, DivisionBadge } from './ui/Badge'
import { ButtonLink } from './ui/Button'
import { cn } from './ui/cn'
import { Price } from './ui/Price'

/** Where to send customers for a product without a price yet. */
export const enquiryHref = (product: Product): string =>
  product.division === 'solar'
    ? `/solar-quote?product=${product.slug}`
    : `/contact?product=${product.slug}`

/** Stock label: out of stock, low stock (≤5) or in stock. */
export const StockStatus = ({ stock, className }: { stock: number; className?: string }) => {
  if (stock <= 0)
    return <span className={cn('text-sm font-medium text-danger', className)}>Out of stock</span>
  if (stock <= 5)
    return <span className={cn('text-sm font-medium text-ink', className)}>Only {stock} left</span>
  return <span className={cn('text-sm font-medium text-success', className)}>In stock</span>
}

/** Product card for grids and carousels. Data comes in through props. */
export const ProductCard = ({
  product,
  className,
  showDivision = true,
}: {
  product: Product
  className?: string
  /** Hide the Aqua/Solar badge on single-division listings. */
  showDivision?: boolean
}) => {
  const category = getCategory(product.category)
  const href = `/product/${product.slug}`
  const survey = needsSiteSurvey(product)
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-colors hover:border-brand-slate',
        className,
      )}
    >
      <div className="relative">
        <ProductImage
          alt={product.name}
          division={product.division}
          icon={category?.icon}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 45vw"
          src={product.images?.[0]}
        />
        <div className="absolute top-2 right-14 left-2 pointer-events-none flex flex-wrap items-start gap-1">
          {showDivision ? <DivisionBadge division={product.division} /> : null}
          {product.badge ? <Badge tone="green">{product.badge}</Badge> : null}
        </div>
        <ProductCardActions name={product.name} slug={product.slug} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p
          className={cn(
            'text-xs font-semibold tracking-wider uppercase',
            product.division === 'aqua' ? 'text-aqua-ink' : 'text-solar-ink',
          )}
        >
          {product.categoryName ?? category?.name}
        </p>
        <h3 className="text-base leading-snug font-semibold sm:text-lg">
          {/* Stretched link: the whole card is clickable, the button stays separate. */}
          <Link className="after:absolute after:inset-0 hover:underline" href={href}>
            {product.name}
          </Link>
        </h3>
        {product.priceOnRequest ? (
          <p className="text-base font-semibold text-ink">Price on request</p>
        ) : (
          <Price mrp={product.mrp} price={product.price} size="sm" />
        )}
        {/* Only warn about stock; "In stock" is the normal case. Systems are made to order. */}
        {survey ? (
          <p className="text-sm text-muted">Final price after a free site survey</p>
        ) : product.stock <= 5 ? (
          <StockStatus stock={product.stock} />
        ) : null}
        <div className="relative z-10 mt-auto pt-2">
          {survey ? (
            <BookSurveyButton fullWidth kw={kitKw(product) ?? undefined} size="sm" />
          ) : product.priceOnRequest ? (
            <ButtonLink fullWidth href={enquiryHref(product)} size="sm" variant="outline">
              Get a quote
            </ButtonLink>
          ) : (
            <AddToCartButton fullWidth product={product} size="sm" />
          )}
        </div>
      </div>
    </article>
  )
}
