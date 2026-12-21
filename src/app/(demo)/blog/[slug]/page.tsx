import {
  ArrowRight,
  CalendarDays,
  Clock,
  Droplets,
  Facebook,
  FolderOpen,
  Linkedin,
  MessageCircle,
  Sun,
  UserRound,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BlockTitle } from '@/components/ecozynth/blocks'
import { ProductCard } from '@/components/ecozynth/ProductCard'
import { ResponsiveImage } from '@/components/ecozynth/ResponsiveImage'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { Container } from '@/components/ecozynth/ui/layout'
import { estimateSubsidy, SITE_URL } from '@/demo/config'
import { blogDivision, blogPosts, blogProductSearch, getBlogPost } from '@/demo/data/blog'
import { blogImages, siteImages } from '@/demo/data/images'
import type { BlogPost, Product } from '@/demo/data/types'
import { formatDate, formatINR } from '@/demo/format'
import { searchCatalog } from '@/lib/product-search'
import { getSolarValues } from '@/lib/solar-settings'
import { EstimateNote } from '@/components/ecozynth/ui/EstimateNote'

/** The X (formerly Twitter) logo; lucide only has the old bird. */
const XLogo = ({ className }: { className?: string }) => (
  <svg aria-hidden className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.9 2H22l-7.2 8.2L23.3 22h-6.6l-5.2-6.8L5.5 22H2.4l7.7-8.8L1.9 2h6.8l4.7 6.2L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
  </svg>
)

/** First shop product for each of the article's searches, without repeats, up to three. */
const relatedProducts = async (slug: string): Promise<Product[]> => {
  const found: Product[] = []
  for (const query of blogProductSearch[slug] ?? []) {
    const match = (await searchCatalog(query)).find((p) => !found.some((f) => f.id === p.id))
    if (match) found.push(match)
    if (found.length === 3) break
  }
  return found
}

/** Approximate cost table for common home sizes, from the same values as the calculator. */
const SolarCostTable = async () => {
  const values = await getSolarValues()
  const rows = [2, 3, 5].map((kw) => {
    const cost = kw * 1000 * values.COST_PER_WATT.home
    const subsidy = estimateSubsidy(kw, 'home', values)
    return { kw, cost, subsidy, net: cost - subsidy }
  })
  return (
    <figure className="mt-6 overflow-hidden rounded-[var(--radius-card)] border border-line">
      {/* Phones: one small card per system size */}
      <ul className="divide-y divide-line sm:hidden">
        {rows.map((r) => (
          <li className="px-4 py-3" key={r.kw}>
            <p className="font-heading text-lg font-semibold">{r.kw} kW system</p>
            <dl className="mt-1 grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5">
              <dt className="text-muted">Estimated price*</dt>
              <dd className="text-right">{formatINR(r.cost)}</dd>
              <dt className="text-muted">Subsidy</dt>
              <dd className="text-right text-brand-green-dark">− {formatINR(r.subsidy)}</dd>
              <dt className="font-semibold">Net cost*</dt>
              <dd className="text-right font-semibold">{formatINR(r.net)}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-base">
          <thead className="bg-surface-alt text-ink">
            <tr>
              <th className="px-4 py-3 font-semibold">System size</th>
              <th className="px-4 py-3 font-semibold">Estimated price*</th>
              <th className="px-4 py-3 font-semibold">Subsidy</th>
              <th className="px-4 py-3 font-semibold">Net cost*</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.kw}>
                <td className="px-4 py-3 font-medium">{r.kw} kW</td>
                <td className="px-4 py-3">{formatINR(r.cost)}</td>
                <td className="px-4 py-3 text-brand-green-dark">− {formatINR(r.subsidy)}</td>
                <td className="px-4 py-3 font-semibold">{formatINR(r.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="border-t border-line bg-surface px-4 py-3 text-sm text-muted">
        <EstimateNote />
        <p className="mt-1">
          For an on-grid home system in Bengaluru. You pay the full price first; the subsidy is
          credited to your bank account after commissioning. Your exact price comes after a free
          site survey.
        </p>
      </figcaption>
    </figure>
  )
}

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost((await params).slug)
  return { title: post?.title ?? 'Article', description: post?.excerpt }
}

const PostMeta = ({ post, light = false }: { post: BlogPost; light?: boolean }) => (
  <ul
    className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${light ? 'font-medium text-surface/85' : 'text-muted [&_svg]:text-brand-green-dark'}`}
  >
    <li className="flex items-center gap-1.5">
      <CalendarDays aria-hidden className="size-4" />
      <time dateTime={post.date}>{formatDate(post.date)}</time>
    </li>
    <li className="flex items-center gap-1.5">
      <FolderOpen aria-hidden className="size-4" />
      {post.category}
    </li>
    {light ? (
      <>
        <li className="flex items-center gap-1.5">
          <Clock aria-hidden className="size-4" />
          {post.readTime}
        </li>
        <li className="flex items-center gap-1.5">
          <UserRound aria-hidden className="size-4" />
          By Ecozynth team
        </li>
      </>
    ) : null}
  </ul>
)

const CTA = {
  solar: {
    image: siteImages.cardSolar,
    title: 'Ready to switch to solar?',
    text: 'Book a free site survey. Our team checks your roof and bills and tells you the right system size and your subsidy.',
    label: 'Get a free quote',
    href: '/solar-quote',
  },
  aqua: {
    image: siteImages.cardAqua,
    title: 'Want soft water at home?',
    text: 'Answer a few quick questions and we suggest the right softener or filter for your home.',
    label: 'Find the right filter',
    href: '/filter-guide',
  },
} as const

export default async function BlogArticlePage({ params }: Props) {
  const post = getBlogPost((await params).slug)
  if (!post) notFound()

  const division = blogDivision(post)
  const cover = blogImages[post.slug]
  // The banner shows the article's own photo, the same one as on its blog card.
  const banner = cover ?? (division === 'solar' ? siteImages.heroSolar : siteImages.showerWide)
  const cta = CTA[division]
  const latest = [...blogPosts]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)
  const products = await relatedProducts(post.slug)

  const url = `${SITE_URL}/blog/${post.slug}`
  const enc = encodeURIComponent
  const shares = [
    {
      label: 'WhatsApp',
      icon: MessageCircle,
      href: `https://wa.me/?text=${enc(`${post.title} ${url}`)}`,
    },
    {
      label: 'Facebook',
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
    },
    {
      label: 'X',
      icon: XLogo,
      href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(post.title)}`,
    },
    {
      label: 'LinkedIn',
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
    },
  ]
  const FallbackIcon = division === 'solar' ? Sun : Droplets

  return (
    <>
      {/* Banner with the title */}
      <section className="relative overflow-hidden bg-ink">
        <div aria-hidden className="absolute inset-0">
          <ResponsiveImage className="object-[50%_40%]" image={banner} priority sizes="100vw" />
        </div>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, color-mix(in oklab, var(--ink) 70%, transparent), color-mix(in oklab, var(--ink) 80%, transparent))',
          }}
        />
        <Container className="relative py-16 text-center sm:py-20">
          <h1 className="font-heading mx-auto max-w-4xl text-3xl leading-tight font-semibold text-surface sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex justify-center">
            <PostMeta light post={post} />
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
        {/* Sidebar: latest posts and a call to action */}
        <aside className="order-2 space-y-8 self-start lg:sticky lg:top-24 lg:order-1">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-semibold text-ink">Latest posts</h2>
            <ul className="mt-4 divide-y divide-line">
              {latest.map((p) => {
                const thumb = blogImages[p.slug]
                return (
                  <li key={p.slug}>
                    <Link className="group flex items-center gap-4 py-4" href={`/blog/${p.slug}`}>
                      <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface-alt">
                        {thumb ? <ResponsiveImage image={thumb} sizes="80px" /> : null}
                      </span>
                      <span className="min-w-0">
                        <span className="font-heading block leading-snug font-semibold text-ink transition-colors group-hover:text-brand-green-dark">
                          {p.title}
                        </span>
                        <span className="mt-2 block">
                          <PostMeta post={p} />
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-6 text-surface sm:p-7">
            <div aria-hidden className="absolute inset-0">
              <ResponsiveImage image={cta.image} sizes="(min-width: 1024px) 400px, 100vw" />
            </div>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, color-mix(in oklab, var(--ink) 15%, transparent) 10%, color-mix(in oklab, var(--ink) 88%, transparent) 70%)',
              }}
            />
            <div className="relative">
              <h2 className="font-heading text-3xl leading-tight font-semibold text-surface sm:text-4xl">
                {cta.title}
              </h2>
              <p className="mt-3 leading-relaxed text-surface/85">{cta.text}</p>
              <Link className={buttonClasses({ size: 'lg', className: 'mt-6' })} href={cta.href}>
                {cta.label}
                <ArrowRight aria-hidden className="size-5" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Article */}
        <article className="order-1 min-w-0 lg:order-2">
          <div className="aspect-[16/9] overflow-hidden rounded-[1.75rem]">
            {cover ? (
              <ResponsiveImage image={cover} priority sizes="(min-width: 1024px) 900px, 100vw" />
            ) : (
              <div
                aria-hidden
                className="flex h-full w-full items-center justify-center bg-brand-green/10"
              >
                <FallbackIcon className="size-20 text-brand-green-dark/60" strokeWidth={1.25} />
              </div>
            )}
          </div>

          <p className="mt-8 text-lg leading-relaxed font-medium text-ink">{post.excerpt}</p>

          {post.sections.map((s) => {
            const Heading = s.level === 2 ? 'h2' : 'h3'
            return (
              <section className={s.level === 2 ? 'mt-10' : 'mt-7'} key={s.id}>
                <Heading
                  className={
                    s.level === 2
                      ? 'font-heading scroll-mt-24 text-2xl leading-tight font-semibold text-ink sm:text-4xl'
                      : 'font-heading scroll-mt-24 text-xl font-semibold text-ink sm:text-2xl'
                  }
                  id={s.id}
                >
                  {s.heading}
                </Heading>
                {s.paragraphs.map((p, i) => (
                  <p className="mt-4 leading-relaxed text-ink/80 sm:text-[1.05rem]" key={i}>
                    {p}
                  </p>
                ))}
                {post.slug === 'how-much-does-rooftop-solar-cost' &&
                s.id === 'subsidy-and-net-cost' ? (
                  <SolarCostTable />
                ) : null}
              </section>
            )
          })}

          <div className="mt-12 flex flex-col gap-6 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between">
            {post.tags?.length ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading mr-1 text-lg font-semibold text-ink">Tags:</span>
                {post.tags.map((t) => (
                  <span
                    className="rounded-lg border border-line bg-surface px-2.5 py-1 text-[13px] font-medium text-ink"
                    key={t}
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : (
              <span />
            )}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-heading text-lg font-semibold text-ink">Share this post:</span>
              <ul className="flex gap-2">
                {shares.map(({ label, icon: ShareIcon, href }) => (
                  <li key={label}>
                    <a
                      aria-label={`Share on ${label}`}
                      className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-brand-green-dark transition hover:-translate-y-0.5 hover:border-brand-green-dark"
                      href={href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <ShareIcon aria-hidden className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Container>

      {products.length ? (
        <Container className="pb-16">
          <BlockTitle>Products in this article</BlockTitle>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </Container>
      ) : null}
    </>
  )
}
