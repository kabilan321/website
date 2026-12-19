import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AddToCartButton } from '@/components/ecozynth/AddToCartButton'
import { Breadcrumbs } from '@/components/ecozynth/Breadcrumbs'
import { enquiryHref, StockStatus } from '@/components/ecozynth/ProductCard'
import { ProductImage } from '@/components/ecozynth/ProductImage'
import { ProductGrid } from '@/components/ecozynth/ShopListing'
import { Accordion } from '@/components/ecozynth/ui/Accordion'
import { DivisionBadge } from '@/components/ecozynth/ui/Badge'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card, Container } from '@/components/ecozynth/ui/layout'
import { Price } from '@/components/ecozynth/ui/Price'
import { Rating } from '@/components/ecozynth/ui/Rating'
import { getCategory } from '@/demo/data/categories'
import { getProductsByDivision } from '@/demo/data/products'
import type { Product } from '@/demo/data/types'
import { formatDate } from '@/demo/format'
import { getShopData, getShopProduct } from '@/lib/catalog'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getShopProduct((await params).slug)
  return { title: product?.name ?? 'Product' }
}

const specRows = (product: Product): [string, string][] => {
  if (product.source === 'medusa') return (product.customSpecs ?? []).map((s) => [s.label, s.value])
  return product.division === 'aqua'
    ? [
        ['Stages', product.specs.stages],
        ['Filter life', product.specs.filterLife],
        ['Connection size', product.specs.connectionSize],
        ['Warranty', product.specs.warranty],
      ]
    : [
        ['Capacity', `${product.capacityKw} kW`],
        ['Panels', product.panelCount ? `${product.panelCount} × ${product.panelWp} Wp` : '—'],
        ['Phase', `${product.phase}-phase`],
        ['Inverter', product.inverterBrand],
        ['Warranty', `${product.warrantyYears} years`],
        ['Installation included', product.includesInstallation ? 'Yes' : 'No'],
      ]
}

const IMAGE_SIZES_MAIN = '(min-width: 1024px) 50vw, 100vw'
const IMAGE_SIZES_THUMB = '(min-width: 1024px) 12vw, 25vw'

export default async function ProductPage({ params }: Props) {
  const product = await getShopProduct((await params).slug)
  if (!product) notFound()

  const fromMedusa = product.source === 'medusa'
  const category = getCategory(product.category)
  const categoryName = product.categoryName ?? category?.name
  // Related products from the same source as this product
  const divisionProducts = fromMedusa
    ? (await getShopData(product.division)).products
    : getProductsByDivision(product.division)
  const related = divisionProducts.filter((p) => p.id !== product.id).slice(0, 4)

  const images = product.images ?? []
  // Demo products show 4 placeholder thumbnails; Medusa products their other photos
  const thumbnails: (string | undefined)[] = fromMedusa ? images.slice(1, 5) : [undefined, undefined, undefined, undefined]
  const specs = specRows(product)
  const description = product.description

  const details = [
    description.length
      ? {
          id: 'description',
          title: 'Description',
          content: description.map((p, i) => (
            <p className="mt-2 whitespace-pre-line" key={i}>
              {p}
            </p>
          )),
        }
      : null,
    specs.length
      ? {
          id: 'specs',
          title: 'Specifications',
          content: (
            <table className="w-full text-sm">
              <tbody>
                {specs.map(([k, v]) => (
                  <tr className="border-b border-line last:border-0" key={k}>
                    <th className="py-2 pr-4 text-left font-medium text-ink" scope="row">
                      {k}
                    </th>
                    <td className="py-2">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ),
        }
      : null,
    fromMedusa
      ? null
      : { id: 'install', title: 'Installation', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    product.faqs.length
      ? {
          id: 'faq',
          title: 'FAQ',
          content: product.faqs.map((f) => (
            <div className="mt-2" key={f.question}>
              <p className="font-medium text-ink">{f.question}</p>
              <p>{f.answer}</p>
            </div>
          )),
        }
      : null,
  ].filter((item) => item !== null)

  const priceBlock = (size: 'sm' | 'lg') =>
    product.priceOnRequest ? (
      <p className={size === 'lg' ? 'text-2xl font-semibold text-ink' : 'font-semibold text-ink'}>Price on request</p>
    ) : (
      <Price mrp={size === 'lg' ? product.mrp : undefined} price={product.price} size={size} />
    )

  const buyButton = product.priceOnRequest ? (
    <ButtonLink href={enquiryHref(product)} size="lg">
      Get a quote
    </ButtonLink>
  ) : (
    <AddToCartButton product={product} size="lg" />
  )

  return (
    <>
      <Breadcrumbs
        items={[
          { label: product.division === 'aqua' ? 'Aqua' : 'Solar', href: `/${product.division}` },
          ...(categoryName
            ? [{ label: categoryName, href: `/${product.division}?category=${product.category}` }]
            : []),
          { label: product.name },
        ]}
      />
      <Container className="pb-28 lg:pb-16">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Gallery */}
          <div>
            <ProductImage
              alt={product.name}
              division={product.division}
              icon={category?.icon}
              placeholderLabel="Main product image"
              priority
              sizes={IMAGE_SIZES_MAIN}
              src={images[0]}
            />
            {thumbnails.length ? (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {thumbnails.map((src, n) => (
                  <ProductImage
                    alt={`${product.name}, photo ${n + 2}`}
                    division={product.division}
                    icon={category?.icon}
                    key={src ?? n}
                    sizes={IMAGE_SIZES_THUMB}
                    src={src}
                  />
                ))}
              </div>
            ) : null}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <DivisionBadge division={product.division} />
              {product.badge ? <span className="text-sm font-medium text-brand-green-dark">{product.badge}</span> : null}
            </div>
            <h1 className="text-2xl font-semibold sm:text-3xl">{product.name}</h1>
            {product.reviewCount > 0 ? (
              <a className="w-fit" href="#reviews">
                <Rating count={product.reviewCount} value={product.rating} />
              </a>
            ) : null}
            {priceBlock('lg')}
            {product.priceOnRequest ? null : <p className="-mt-2 text-xs text-muted">Inclusive of all taxes</p>}
            <StockStatus stock={product.stock} />
            {product.shortDescription ? (
              <p className="whitespace-pre-line text-muted">
                {fromMedusa
                  ? product.shortDescription
                  : `${product.shortDescription} Lorem ipsum dolor sit amet, consectetur adipiscing elit.`}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-3">
              {buyButton}
              {product.division === 'solar' && !product.priceOnRequest ? (
                <ButtonLink href={`/solar-quote?product=${product.slug}`} size="lg" variant="outline">
                  Get a quote
                </ButtonLink>
              ) : null}
            </div>
            {product.division === 'solar' && product.whatsIncluded.length ? (
              <Card className="bg-solar-50 p-4">
                <h2 className="font-semibold">What’s included</h2>
                <ul className="mt-2 list-disc pl-5 text-sm text-muted">
                  {product.whatsIncluded.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Card>
            ) : null}
          </div>
        </div>

        {/* Details */}
        {details.length ? (
          <Accordion className="mt-10" defaultOpen={[details[0].id]} items={details} />
        ) : null}

        {/* Reviews */}
        {product.reviews.length ? (
          <section aria-labelledby="reviews" className="mt-10">
            <h2 className="mb-4 text-xl font-semibold" id="reviews">
              Reviews ({product.reviewCount})
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {product.reviews.map((review) => (
                <li key={review.id}>
                  <Card className="h-full p-4">
                    <Rating showValue={false} value={review.rating} />
                    <p className="mt-2 font-medium">{review.title}</p>
                    <p className="mt-1 text-muted">{review.body}</p>
                    <p className="mt-2 text-xs text-muted">
                      {review.author}, {review.city} · {formatDate(review.date)}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {related.length ? (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-semibold">Related products</h2>
            <ProductGrid products={related} />
          </section>
        ) : null}
      </Container>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3 lg:hidden">
        {priceBlock('sm')}
        {product.priceOnRequest ? (
          <ButtonLink href={enquiryHref(product)}>Get a quote</ButtonLink>
        ) : (
          <AddToCartButton product={product} />
        )}
      </div>
    </>
  )
}
