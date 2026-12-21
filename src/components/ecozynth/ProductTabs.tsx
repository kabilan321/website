'use client'

import { ArrowRight, Droplets, Sun } from 'lucide-react'
import Link from 'next/link'
import { useId, useRef, useState, type KeyboardEvent } from 'react'

import type { Division, Product } from '@/demo/data/types'

import { ProductCard } from './ProductCard'
import { cn } from './ui/cn'

type Tab = { division: Division; label: string; href: string; products: Product[] }

const ICONS = { solar: Sun, aqua: Droplets } as const

/** Solar / Aqua tabs with a few products each and a link to the full shop. */
export const ProductTabs = ({ tabs }: { tabs: Tab[] }) => {
  const [active, setActive] = useState(0)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (active + step + tabs.length) % tabs.length
    setActive(next)
    buttons.current[next]?.focus()
  }

  return (
    <div>
      <div className="flex justify-center">
        <div
          aria-label="Product range"
          className="inline-flex gap-1 rounded-full border border-line bg-surface p-1.5 shadow-sm"
          onKeyDown={onKeyDown}
          role="tablist"
        >
          {tabs.map((tab, i) => {
            const TabIcon = ICONS[tab.division]
            const selected = i === active
            return (
              <button
                aria-controls={`${id}-panel-${i}`}
                aria-selected={selected}
                className={cn(
                  'inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold transition-colors sm:px-8',
                  selected
                    ? 'bg-brand-green-dark text-surface shadow'
                    : 'text-ink hover:bg-surface-alt',
                )}
                id={`${id}-tab-${i}`}
                key={tab.division}
                onClick={() => setActive(i)}
                ref={(el) => {
                  buttons.current[i] = el
                }}
                role="tab"
                tabIndex={selected ? 0 : -1}
                type="button"
              >
                <TabIcon
                  aria-hidden
                  className={cn('size-5', selected ? 'text-surface' : 'text-brand-green-dark')}
                />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {tabs.map((tab, i) => (
        <div
          aria-labelledby={`${id}-tab-${i}`}
          className="mt-8"
          hidden={i !== active}
          id={`${id}-panel-${i}`}
          key={tab.division}
          role="tabpanel"
        >
          {tab.products.length ? (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
              {tab.products.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} showDivision={false} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-dashed border-line p-8 text-center text-muted">
              New {tab.label} products are being added. Please check back soon.
            </p>
          )}
          <div className="mt-8 flex justify-center">
            <Link
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-green-dark px-6 font-semibold text-brand-green-dark transition-colors hover:bg-brand-green-dark hover:text-surface"
              href={tab.href}
            >
              Show all {tab.label} products
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
