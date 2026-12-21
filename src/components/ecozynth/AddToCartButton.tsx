'use client'

import { Check, LoaderCircle, ShoppingCart } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import type { Product } from '@/demo/data/types'
import { addToCart } from '@/demo/state/cart'
import { openCart } from './cart/events'

import { Button, type ButtonSize, type ButtonVariant } from './ui/Button'
import { cn } from './ui/cn'

/** Short "Adding…" moment so the click feels answered, then "Added" before resetting. */
const ADDING_MS = 400
const ADDED_MS = 2000

/**
 * Adds a product to the cart and opens the side cart. Presses in on click, shows
 * "Adding…" then "Added" with a tick. Disabled when out of stock.
 */
export const AddToCartButton = ({
  product,
  quantity = 1,
  variant,
  buttonVariant = 'primary',
  size = 'md',
  fullWidth,
  className,
  label = 'Add to cart',
  onAdded,
}: {
  product: Product
  quantity?: number
  /** Selected variant option, e.g. "Chrome". */
  variant?: string
  buttonVariant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
  label?: string
  onAdded?: () => void
}) => {
  const outOfStock = product.stock <= 0
  const [state, setState] = useState<'idle' | 'adding' | 'added'>('idle')
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const onClick = () => {
    if (state !== 'idle') return
    setState('adding')
    timers.current.push(
      window.setTimeout(() => {
        addToCart(product, quantity, variant)
        onAdded?.()
        setState('added')
        openCart()
        timers.current.push(window.setTimeout(() => setState('idle'), ADDED_MS))
      }, ADDING_MS),
    )
  }

  return (
    <Button
      aria-live="polite"
      className={cn(
        'transition-all duration-200 active:scale-[0.97]',
        state === 'added' && 'bg-success hover:bg-success',
        className,
      )}
      disabled={outOfStock}
      fullWidth={fullWidth}
      onClick={onClick}
      size={size}
      variant={buttonVariant}
    >
      {state === 'adding' ? (
        <>
          <LoaderCircle aria-hidden className="size-4 animate-spin" />
          Adding…
        </>
      ) : state === 'added' ? (
        <>
          <Check aria-hidden className="eco-pop size-4" strokeWidth={3} />
          Added
        </>
      ) : (
        <>
          <ShoppingCart aria-hidden className="size-4" />
          {outOfStock ? 'Out of stock' : label}
        </>
      )}
    </Button>
  )
}
