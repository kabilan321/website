import { ArrowRight, CalendarDays, Clock, Droplets, Sun } from 'lucide-react'
import Link from 'next/link'

import { blogDivision } from '@/demo/data/blog'
import type { SiteImage } from '@/demo/data/images'
import type { BlogPost } from '@/demo/data/types'
import { formatDate } from '@/demo/format'

import { ResponsiveImage } from './ResponsiveImage'

type BlogCardProps = {
  post: Pick<BlogPost, 'slug' | 'title' | 'category' | 'date' | 'readTime' | 'excerpt'>
  image?: SiteImage
  /** Load the image straight away (for the first cards on the page). */
  priority?: boolean
}

/** Light blog card: photo on top, category pill, date and read time, title, excerpt. */
export const BlogCard = ({ post, image, priority = false }: BlogCardProps) => {
  const FallbackIcon = blogDivision(post) === 'solar' ? Sun : Droplets
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
        {image ? (
          <ResponsiveImage
            className="transition-transform duration-500 group-hover:scale-105"
            image={image}
            priority={priority}
            sizes="(min-width: 1024px) 440px, (min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-full w-full items-center justify-center bg-brand-green/10"
          >
            <FallbackIcon className="size-16 text-brand-green-dark/60" strokeWidth={1.25} />
          </div>
        )}
        <span className="absolute top-4 left-4 rounded-md bg-surface px-2.5 py-1 text-xs font-semibold text-brand-green-dark shadow-sm">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <CalendarDays aria-hidden className="size-4 text-brand-green-dark" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </li>
          <li className="flex items-center gap-1.5">
            <Clock aria-hidden className="size-4 text-brand-green-dark" />
            <span>{post.readTime}</span>
          </li>
        </ul>

        <h2 className="mt-3 font-heading text-xl leading-snug font-semibold text-ink transition-colors group-hover:text-brand-green-dark sm:text-2xl">
          <Link
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
            href={`/blog/${post.slug}`}
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>

        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand-green-dark">
          Read article
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </article>
  )
}

/** The newest article, shown large at the top of the blog: photo on the left, text on the right. */
export const FeaturedBlogCard = ({ post, image }: Omit<BlogCardProps, 'priority'>) => {
  const FallbackIcon = blogDivision(post) === 'solar' ? Sun : Droplets
  return (
    <article className="group relative grid overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-300 hover:shadow-lg lg:grid-cols-2">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt lg:aspect-auto lg:min-h-[22rem]">
        {image ? (
          <ResponsiveImage
            className="transition-transform duration-500 group-hover:scale-105"
            image={image}
            priority
            sizes="(min-width: 1024px) 680px, 100vw"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-full w-full items-center justify-center bg-brand-green/10"
          >
            <FallbackIcon className="size-16 text-brand-green-dark/60" strokeWidth={1.25} />
          </div>
        )}
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <span className="rounded-md bg-brand-green-light px-2.5 py-1 text-xs font-semibold text-brand-green-dark">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays aria-hidden className="size-4 text-brand-green-dark" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock aria-hidden className="size-4 text-brand-green-dark" />
            {post.readTime}
          </span>
        </div>
        <h2 className="mt-4 font-heading text-2xl leading-tight font-semibold text-ink transition-colors group-hover:text-brand-green-dark sm:text-3xl lg:text-4xl">
          <Link
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
            href={`/blog/${post.slug}`}
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 line-clamp-3 text-lg leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-dark">
          Read article
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </article>
  )
}
