import { Droplets, LayoutGrid, PiggyBank, Sun, Wrench, type LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { BlogCard, FeaturedBlogCard } from '@/components/ecozynth/BlogCard'
import { PageBanner } from '@/components/ecozynth/PageBanner'
import { cn } from '@/components/ecozynth/ui/cn'
import { Container } from '@/components/ecozynth/ui/layout'
import { blogPosts } from '@/demo/data/blog'
import { blogImages } from '@/demo/data/images'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Practical guides on hard water, filters, rooftop solar and saving on your bills.',
}

/** Icon per blog category for the filter chips; unknown categories get the grid icon. */
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'Hard Water': Droplets,
  'Solar Basics': Sun,
  'How-to': Wrench,
  Savings: PiggyBank,
}

const chipClass =
  'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-[13px] lg:min-h-9 font-medium whitespace-nowrap transition-colors'

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))
  const categories = [...new Set(sorted.map((p) => p.category))]
  const requested = (await searchParams).category
  const active = requested && categories.includes(requested) ? requested : null
  const posts = active ? sorted.filter((p) => p.category === active) : sorted
  // The newest article is featured large when no filter is set.
  const featured = active ? null : (posts[0] ?? null)
  const rest = featured ? posts.slice(1) : posts

  return (
    <>
      <PageBanner
        description="Practical guides on hard water, filters, rooftop solar and saving on your bills."
        eyebrow="Latest blog posts"
        title="Stay updated on solar and clean water"
      />
      <Container className="pt-10 pb-20 sm:pt-14">
        <nav
          aria-label="Blog categories"
          className="scrollbar-none -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {[null, ...categories].map((c) => {
            const ChipIcon = c ? (CATEGORY_ICONS[c] ?? LayoutGrid) : LayoutGrid
            const on = c === active
            return (
              <Link
                aria-current={on ? 'page' : undefined}
                className={cn(
                  chipClass,
                  on
                    ? 'border-brand-green-dark bg-brand-green-dark text-surface'
                    : 'border-line bg-surface text-ink hover:border-ink/30 hover:bg-surface-hover',
                )}
                href={c ? `/blog?category=${encodeURIComponent(c)}` : '/blog'}
                key={c ?? 'all'}
                scroll={false}
              >
                <ChipIcon
                  aria-hidden
                  className={cn('size-4', on ? 'text-surface' : 'text-ink/60')}
                />
                {c ?? 'All articles'}
              </Link>
            )
          })}
        </nav>

        {featured ? (
          <div className="mb-8 lg:mb-10">
            <FeaturedBlogCard image={blogImages[featured.slug]} post={featured} />
          </div>
        ) : null}

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <li key={post.slug}>
              <BlogCard image={blogImages[post.slug]} post={post} priority={i < 3} />
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
