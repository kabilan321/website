'use client'

import { Quote, Star } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import type { Testimonial } from '@/demo/data/types'

import { cn } from './ui/cn'
import { Eyebrow } from './ui/Eyebrow'

const ROTATE_MS = 7000

/** Green for Solar reviews, blue for Aqua reviews. */
const TONE = {
  solar: { panel: 'bg-brand-green-dark', ring: 'ring-brand-green-dark' },
  aqua: { panel: 'bg-aqua-ink', ring: 'ring-aqua-ink' },
} as const

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

const Stars = ({ rating, className }: { rating: number; className?: string }) => (
  <span aria-hidden className={cn('flex gap-1', className)}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star className={cn('size-5', i < rating ? 'fill-current' : 'opacity-40')} key={i} />
    ))}
  </span>
)

const Avatar = ({ t, className, sizes }: { t: Testimonial; className?: string; sizes: string }) => (
  <span className={cn('relative block overflow-hidden rounded-full bg-surface-alt', className)}>
    {t.photo ? (
      <Image
        alt=""
        className="object-cover"
        fill
        sizes={sizes}
        src={t.photo}
        style={{ objectPosition: t.photoPosition ?? '50% 30%' }}
      />
    ) : (
      <span className="grid size-full place-items-center font-heading font-semibold text-ink">
        {initials(t.name)}
      </span>
    )}
  </span>
)

/**
 * Reviews block: customer photos on the left, the chosen review in a slanted panel on the
 * right (green for a Solar customer, blue for an Aqua customer). Rotates on its own until
 * the visitor hovers, focuses or picks a customer.
 */
export const TestimonialShowcase = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [touched, setTouched] = useState(false)

  const list = testimonials

  useEffect(() => {
    if (paused || touched || list.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActive((i) => (i + 1) % list.length)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [paused, touched, list.length])

  const current = list[active] ?? list[0]
  if (!current) return null
  const tone = TONE[current.division]

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div>
        <Eyebrow>Customer reviews</Eyebrow>
        <h2 className="mt-3 text-3xl leading-tight font-bold sm:text-4xl xl:text-5xl">
          What our customers are saying about us
        </h2>

        <ul
          aria-label="Choose a review"
          className="mt-8 grid w-fit grid-cols-3 gap-x-5 gap-y-4 sm:gap-x-6"
        >
          {list.map((t, i) => {
            const on = t.id === current.id
            return (
              <li key={t.id}>
                <button
                  aria-label={`Show review from ${t.name}`}
                  aria-pressed={on}
                  className="group flex w-24 flex-col items-center gap-2 text-center sm:w-28"
                  onClick={() => {
                    setActive(i)
                    setTouched(true)
                  }}
                  type="button"
                >
                  <Avatar
                    className={cn(
                      'size-20 ring-offset-2 ring-offset-surface transition sm:size-24',
                      on
                        ? cn('ring-4', tone.ring)
                        : 'opacity-70 grayscale-[30%] group-hover:opacity-100',
                    )}
                    sizes="96px"
                    t={t}
                  />
                  <span
                    className={cn(
                      'text-sm leading-tight',
                      on ? 'font-semibold text-ink' : 'text-muted',
                    )}
                  >
                    {t.name.split(' ')[0]}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <p className="mt-6 text-muted">Tap a photo to read what they said.</p>
      </div>

      <figure
        className={cn(
          'flex min-h-[24rem] flex-col justify-center px-6 pt-20 pb-10 text-surface transition-colors duration-500 [clip-path:polygon(0_10%,100%_0,100%_100%,0_100%)] sm:px-12 lg:min-h-[30rem] lg:pt-24 lg:[clip-path:polygon(0_20%,100%_0,100%_100%,0_100%)]',
          tone.panel,
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <Quote aria-hidden className="size-12 rotate-180 text-surface/90" strokeWidth={1.25} />
          <Stars className="text-surface" rating={current.rating} />
        </div>
        <blockquote aria-live={touched ? 'polite' : 'off'} className="mt-5" key={current.id}>
          <p className="text-xl leading-relaxed sm:text-2xl">“{current.quote}”</p>
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4 border-t border-surface/25 pt-6">
          <Avatar className="size-14 shrink-0 ring-2 ring-surface/70" sizes="56px" t={current} />
          <span>
            <span className="block font-heading text-xl font-bold">{current.name}</span>
            <span className="block text-sm text-surface/85">
              {current.product}
              {current.city ? ` · ${current.city}` : null}
            </span>
            <span className="sr-only">Rated {current.rating} out of 5</span>
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
