'use client'

import { Loader2, Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'

import { formatINR } from '@/demo/format'
import { type ProductSuggestion, suggestProducts } from '@/lib/search-actions'

import { inputClasses } from '../forms/Fields'
import { cn } from '../ui/cn'

/** Wait this long after the last key press before looking up suggestions. */
const DEBOUNCE_MS = 180

/**
 * Product search with up to 5 instant suggestions from the shop catalogue (ARIA combobox).
 * Submitting goes to /search?q=…, which lists every matching product.
 */
export const SearchBox = ({
  className,
  autoFocus,
  onNavigate,
  initialQuery = '',
  tone = 'default',
}: {
  className?: string
  /** "glass": see-through style for the header on top of the home page photo. */
  tone?: 'default' | 'glass'
  autoFocus?: boolean
  /** Called after navigating (e.g. to close the mobile search bar). */
  onNavigate?: () => void
  initialQuery?: string
}) => {
  const router = useRouter()
  const listId = useId()
  const [query, setQuery] = useState(initialQuery)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)

  /** The latest answer and the query it belongs to. */
  const [found, setFound] = useState<{ q: string; results: ProductSuggestion[]; total: number }>({
    q: '',
    results: [],
    total: 0,
  })
  const latest = useRef(0)
  const trimmed = query.trim()
  const showList = open && trimmed.length > 0
  const current = found.q === trimmed
  const suggestions = current ? found.results : []
  const total = current ? found.total : 0
  const loading = trimmed.length > 0 && !current

  // Look up suggestions shortly after typing stops; ignore answers to older queries.
  useEffect(() => {
    if (!trimmed) return
    const ticket = ++latest.current
    const timer = window.setTimeout(() => {
      suggestProducts(trimmed)
        .then((res) => {
          if (ticket === latest.current) setFound({ q: trimmed, ...res })
        })
        .catch(() => {
          if (ticket === latest.current) setFound({ q: trimmed, results: [], total: 0 })
        })
    }, DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [trimmed])

  const go = (href: string) => {
    setOpen(false)
    setActive(-1)
    router.push(href)
    onNavigate?.()
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (active >= 0 && suggestions[active]) {
      go(`/product/${suggestions[active].slug}`)
      return
    }
    if (!trimmed) return
    go(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActive((i) => Math.min(i + 1, suggestions.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => Math.max(i - 1, -1))
    } else if (event.key === 'Escape') {
      setOpen(false)
      setActive(-1)
    }
  }

  return (
    <form className={cn('relative', className)} onSubmit={onSubmit} role="search">
      <label className="sr-only" htmlFor={`${listId}-input`}>
        Search products
      </label>
      <Search
        aria-hidden
        className={cn(
          'pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2',
          tone === 'glass' ? 'text-surface/80' : 'text-muted',
        )}
      />
      <input
        aria-activedescendant={active >= 0 ? `${listId}-opt-${active}` : undefined}
        aria-autocomplete="list"
        aria-controls={listId}
        aria-expanded={showList}
        autoComplete="off"
        autoFocus={autoFocus}
        className={cn(
          inputClasses,
          'pl-9 transition-colors',
          tone === 'glass' &&
            'border-surface/30 bg-surface/10 text-surface backdrop-blur-sm placeholder:text-surface/75 focus:border-surface focus:ring-surface/30',
        )}
        enterKeyHint="search"
        id={`${listId}-input`}
        onBlur={() => setOpen(false)}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
          setActive(-1)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder="Search products…"
        role="combobox"
        type="search"
        value={query}
      />
      {showList ? (
        <ul
          className="absolute top-full right-0 z-50 mt-1 w-full min-w-full overflow-hidden rounded-xl border border-line bg-surface shadow-lg sm:w-[24rem]"
          id={listId}
          role="listbox"
        >
          {suggestions.length === 0 ? (
            <li className="flex items-center gap-2 px-3 py-3 text-sm text-muted">
              {loading ? (
                <>
                  <Loader2 aria-hidden className="size-4 animate-spin" />
                  Searching…
                </>
              ) : (
                'No matching products. Try another word, like “softener” or “solar kit”.'
              )}
            </li>
          ) : (
            suggestions.map((product, index) => (
              <li
                aria-selected={index === active}
                id={`${listId}-opt-${index}`}
                key={product.slug}
                role="option"
              >
                <Link
                  className={cn(
                    'flex min-h-14 items-center gap-3 px-3 py-2 text-sm hover:bg-surface-hover',
                    index === active && 'bg-surface-hover',
                  )}
                  href={`/product/${product.slug}`}
                  onClick={() => go(`/product/${product.slug}`)}
                  // Keep focus in the input so onBlur doesn't close the list before the click.
                  onMouseDown={(event) => event.preventDefault()}
                >
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-line bg-surface">
                    {product.image ? (
                      <Image
                        alt=""
                        className="object-contain"
                        fill
                        sizes="40px"
                        src={product.image}
                      />
                    ) : (
                      <Search
                        aria-hidden
                        className="absolute top-1/2 left-1/2 size-4 -translate-1/2 text-muted"
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-ink">{product.name}</span>
                    <span
                      className={cn(
                        'block truncate text-xs font-medium',
                        product.division === 'aqua' ? 'text-aqua-ink' : 'text-solar-ink',
                      )}
                    >
                      {product.category}
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold text-ink">
                    {product.priceOnRequest ? 'On request' : formatINR(product.price)}
                  </span>
                </Link>
              </li>
            ))
          )}
          <li className="border-t border-line">
            <button
              className="flex min-h-11 w-full items-center gap-2 px-3 text-left text-sm font-medium text-brand-green-dark hover:bg-surface-hover"
              onMouseDown={(event) => event.preventDefault()}
              type="submit"
            >
              <Search aria-hidden className="size-4" />
              {total === 1
                ? `See 1 product for “${trimmed}”`
                : total > 1
                  ? `See all ${total} products for “${trimmed}”`
                  : `Search for “${trimmed}”`}
            </button>
          </li>
        </ul>
      ) : null}
    </form>
  )
}
