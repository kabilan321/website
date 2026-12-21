import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AddToCartButton } from '@/components/ecozynth/AddToCartButton'
import { enquiryHref, StockStatus } from '@/components/ecozynth/ProductCard'
import { BookSurveyButton } from '@/components/ecozynth/leads/BookSurveyButton'
import { PincodeCheck } from '@/components/ecozynth/product/PincodeCheck'
import { ProductGallery } from '@/components/ecozynth/product/ProductGallery'
import { TrustRow } from '@/components/ecozynth/product/TrustRow'
import { afterSubsidy, kitKw, needsSiteSurvey } from '@/components/ecozynth/solar-kit'
import { ProductGrid } from '@/components/ecozynth/ShopListing'
import { Accordion } from '@/components/ecozynth/ui/Accordion'
import { DivisionBadge } from '@/components/ecozynth/ui/Badge'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card, Container } from '@/components/ecozynth/ui/layout'
import { Price } from '@/components/ecozynth/ui/Price'
import { Rating } from '@/components/ecozynth/ui/Rating'
import { getCategory } from '@/demo/data/categories'
import type { Product } from '@/demo/data/types'
import { EMI_NOTE } from '@/demo/config'
import { formatDate, formatINR } from '@/demo/format'
import { getShopData, getShopProduct } from '@/lib/catalog'
import { getSolarValues } from '@/lib/solar-settings'
import { EstimateNote } from '@/components/ecozynth/ui/EstimateNote'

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

/** Installation tab text for demo products. */
const installationText = (product: Product, survey: boolean) =>
  product.division === 'solar'
    ? survey
      ? [
          'Installed by the Ecozynth team after a free site survey. Our engineer checks your roof, shade and wiring, and you get the final design and price before any work starts.',
          'We handle the BESCOM net-metering application and, for homes, help with the PM Surya Ghar subsidy paperwork.',
        ]
      : [
          'This part is usually fitted as part of a solar installation. Ask us if you need our team to fit it on your existing system.',
        ]
    : [
        'Shower and tap filters fit in minutes without tools. Each comes with simple fitting instructions.',
        'Water softeners and whole-house conditioners are installed by our technician on request. Book a visit on the Aqua service page.',
      ]

export default async function ProductPage({ params }: Props) {
  const product = await getShopProduct((await params).slug)
  if (!product) notFound()

  const fromMedusa = product.source === 'medusa'
  const category = getCategory(product.category)
  // Related products from the same source as this product
  const divisionProducts = (await getShopData(product.division)).products
  const related = divisionProducts.filter((p) => p.id !== product.id).slice(0, 4)

  const images = product.images ?? []
  const survey = needsSiteSurvey(product)
  const subsidy = survey ? afterSubsidy(product, await getSolarValues()) : null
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
                  <tr className="border-b border-line align-top last:border-0" key={k}>
                    <th className="w-2/5 py-2 pr-4 text-left font-medium text-ink" scope="row">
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
      : {
          id: 'install',
          title: 'Installation',
          content: installationText(product, survey).map((p) => (
            <p className="mt-2" key={p}>
              {p}
            </p>
          )),
        },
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
      <p className={size === 'lg' ? 'text-2xl font-semibold text-ink' : 'font-semibold text-ink'}>
        Price on request
      </p>
    ) : (
      <Price mrp={size === 'lg' ? product.mrp : undefined} price={product.price} size={size} />
    )

  const buyButton = survey ? (
    <BookSurveyButton kw={kitKw(product) ?? undefined} size="lg" />
  ) : product.priceOnRequest ? (
    <ButtonLink href={enquiryHref(product)} size="lg">
      Get a quote
    </ButtonLink>
  ) : (
    <AddToCartButton product={product} size="lg" />
  )

  return (
    <>
      <Container className="pt-6 pb-28 sm:pt-8 lg:pb-16">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          {/* Gallery */}
          <div>
            <ProductGallery
              division={product.division}
              icon={category?.icon}
              images={images}
              name={product.name}
            />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <DivisionBadge division={product.division} />
              {product.badge ? (
                <span className="text-sm font-medium text-brand-green-dark">{product.badge}</span>
              ) : null}
            </div>
            <h1 className="text-2xl font-semibold sm:text-3xl">{product.name}</h1>
            {product.reviewCount > 0 ? (
              <a className="w-fit" href="#reviews">
                <Rating count={product.reviewCount} value={product.rating} />
              </a>
            ) : null}
            {priceBlock('lg')}
            {product.priceOnRequest ? null : (
              <p className="-mt-2 text-xs text-muted">Inclusive of all taxes</p>
            )}
            {subsidy ? (
              <div className="-mt-1 rounded-[var(--radius-ui)] bg-brand-green-light px-3 py-2 text-sm text-ink">
                <p>
                  About <strong>{formatINR(subsidy.net)}*</strong> after the{' '}
                  {formatINR(subsidy.subsidy)} PM Surya Ghar subsidy for homes.
                </p>
                <EstimateNote className="mt-1" />
                <p className="mt-1">{EMI_NOTE}</p>
              </div>
            ) : survey ? (
              <p className="-mt-1 text-sm text-muted">{EMI_NOTE}</p>
            ) : null}
            {survey ? (
              <p className="text-sm text-muted">
                Indicative price. Your final price comes after a free site survey.
              </p>
            ) : (
              <StockStatus stock={product.stock} />
            )}
            {product.shortDescription ? (
              <p className="whitespace-pre-line text-muted">{product.shortDescription}</p>
            ) : null}
            <div className="flex flex-wrap gap-3">
              {buyButton}
              {survey ? (
                <ButtonLink href="/#savings-calculator" size="lg" variant="outline">
                  Check your savings
                </ButtonLink>
              ) : null}
            </div>
            {product.division === 'aqua' && !product.priceOnRequest ? <PincodeCheck /> : null}
            {product.division === 'solar' && product.whatsIncluded.length ? (
              <Card className="bg-surface-alt p-4">
                <h2 className="font-semibold">What’s included</h2>
                <ul className="mt-2 list-disc pl-5 text-sm text-muted">
                  {product.whatsIncluded.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Card>
            ) : null}
            <TrustRow system={survey} />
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
        {survey ? (
          <BookSurveyButton kw={kitKw(product) ?? undefined} />
        ) : product.priceOnRequest ? (
          <ButtonLink href={enquiryHref(product)}>Get a quote</ButtonLink>
        ) : (
          <AddToCartButton product={product} />
        )}
      </div>
    </>
  )
}
