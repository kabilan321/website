'use client'

import { ChevronLeft, ChevronRight, Droplets, Sun } from 'lucide-react'
import Link from 'next/link'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'

import type { HeroAction, HeroSlide } from '@/demo/data/hero-slides'

import { openChat } from './chat/events'
import { openLeadForm } from './leads/events'
import { scrollToSavings } from './savings/scroll'
import { ResponsiveImage } from './ResponsiveImage'
import { cn } from './ui/cn'
import { Container } from './ui/layout'

const AUTOPLAY_MS = 6000
const SWIPE_PX = 50

const ACCENT = {
  // Headline highlight and main button use the brand green; the division colour stays on the small chip only.
  solar: {
    text: 'text-brand-green',
    chip: 'text-solar',
    button: 'bg-brand-green-dark text-surface',
    dot: 'bg-solar',
    icon: Sun,
  },
  aqua: {
    text: 'text-brand-green',
    chip: 'text-aqua-bright',
    button: 'bg-brand-green-dark text-surface',
    dot: 'bg-aqua-bright',
    icon: Droplets,
  },
} as const

const buttonBase =
  'inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl px-7 font-semibold whitespace-nowrap transition sm:w-auto'

const ActionButton = ({
  action,
  primary,
  division,
}: {
  action: HeroAction
  primary: boolean
  division: HeroSlide['division']
}) => {
  const className = cn(
    buttonBase,
    primary
      ? cn(ACCENT[division].button, 'hover:bg-brand-green')
      : 'border border-surface/60 text-surface backdrop-blur-sm hover:bg-surface hover:text-ink',
  )
  if ('action' in action) {
    return (
      <button
        className={className}
        onClick={() => {
          if (action.action === 'chat') openChat()
          else if (action.action === 'savings') scrollToSavings()
          else openLeadForm({ kind: action.action })
        }}
        type="button"
      >
        {action.label}
      </button>
    )
  }
  return (
    <Link className={className} href={action.href}>
      {action.label}
    </Link>
  )
}

/**
 * Home page hero: full-width photo slider (cross-fade) under the see-through
 * header, centred headline and buttons, and the division cards passed in as
 * children along the bottom.
 */
export const HomeHero = ({ slides, children }: { slides: HeroSlide[]; children?: ReactNode }) => {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const swipeStart = useRef<number | null>(null)
  const count = slides.length

  const go = useCallback((index: number) => setActive(((index % count) + count) % count), [count])

  useEffect(() => {
    if (paused || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActive((i) => (i + 1) % count)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [paused, count])

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') go(active - 1)
    if (event.key === 'ArrowRight') go(active + 1)
  }
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') swipeStart.current = event.clientX
  }
  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return
    const delta = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(delta) > SWIPE_PX) go(active + (delta < 0 ? 1 : -1))
  }

  return (
    <section
      aria-label="Highlights"
      aria-roledescription="carousel"
      className="relative -mt-[57px] overflow-hidden bg-ink lg:-mt-[65px]"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerCancel={() => (swipeStart.current = null)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {/* Background photos, cross-fading */}
      {slides.map((slide, i) => (
        <div
          aria-hidden
          className={cn(
            'absolute inset-0 transition-opacity duration-1000 ease-out',
            i === active ? 'opacity-100' : 'opacity-0',
          )}
          key={slide.id}
        >
          <ResponsiveImage
            className={slide.imagePosition}
            image={slide.image}
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, color-mix(in oklab, var(--color-ink) 70%, transparent) 0%, color-mix(in oklab, var(--color-ink) 55%, transparent) 35%, color-mix(in oklab, var(--color-ink) 45%, transparent) 60%, color-mix(in oklab, var(--color-ink) 75%, transparent) 100%)',
        }}
      />

      <Container className="relative flex flex-col pt-24 pb-8 sm:pt-32 lg:min-h-[100svh] lg:pt-28 lg:pb-10 xl:pt-32">
        <h1 className="sr-only">Ecozynth: rooftop solar and soft water for homes and businesses</h1>

        {/* All slides share one grid cell, so the height never jumps between slides. */}
        <div className="grid text-center">
          {slides.map((slide, i) => {
            const accent = ACCENT[slide.division]
            const selected = i === active
            return (
              <div
                aria-label={`Slide ${i + 1} of ${count}`}
                aria-roledescription="slide"
                className={cn(
                  'col-start-1 row-start-1 mx-auto max-w-4xl transition-all duration-700 ease-out',
                  selected
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-3 opacity-0',
                )}
                inert={!selected}
                key={slide.id}
                role="group"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-surface/30 bg-surface/10 py-1.5 pr-4 pl-3 text-sm font-medium text-surface backdrop-blur-md">
                  <span aria-hidden className="relative flex size-2">
                    <span
                      className={cn(
                        'absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none',
                        accent.dot,
                      )}
                    />
                    <span className={cn('relative size-2 rounded-full', accent.dot)} />
                  </span>
                  <accent.icon aria-hidden className={cn('size-4', accent.chip)} />
                  {slide.badge}
                </span>
                <h2 className="mt-5 text-4xl leading-[1.08] font-semibold text-surface sm:text-5xl lg:text-6xl 2xl:text-7xl">
                  {slide.title}
                  <br />
                  <span className={accent.text}>{slide.highlight}</span>
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-surface/90 sm:text-lg">
                  {slide.text}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <ActionButton action={slide.primary} division={slide.division} primary />
                  <ActionButton
                    action={slide.secondary}
                    division={slide.division}
                    primary={false}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Arrows + dots */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            aria-label="Previous slide"
            className="hidden size-11 place-items-center rounded-full border border-surface/40 text-surface transition hover:bg-surface hover:text-ink sm:grid"
            onClick={() => go(active - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <div className="flex items-center">
            {slides.map((slide, i) => (
              <button
                aria-current={i === active ? 'true' : undefined}
                aria-label={`Go to slide ${i + 1}: ${slide.badge}`}
                className="grid h-11 min-w-11 place-items-center"
                key={slide.id}
                onClick={() => go(i)}
                type="button"
              >
                <span
                  className={cn(
                    'block h-2 rounded-full transition-all',
                    i === active ? 'w-8 bg-surface' : 'w-2 bg-surface/50 hover:bg-surface/80',
                  )}
                />
              </button>
            ))}
          </div>
          <button
            aria-label="Next slide"
            className="hidden size-11 place-items-center rounded-full border border-surface/40 text-surface transition hover:bg-surface hover:text-ink sm:grid"
            onClick={() => go(active + 1)}
            type="button"
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>

        {children ? <div className="mt-10 sm:mt-12 lg:mt-auto lg:pt-8">{children}</div> : null}
      </Container>
    </section>
  )
}
