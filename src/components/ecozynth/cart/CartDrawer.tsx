'use client'

import { ShoppingCart, Trash2, Truck } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { FREE_SHIPPING_THRESHOLD } from '@/demo/config'
import { getCategory } from '@/demo/data/categories'
import { formatINR } from '@/demo/format'
import {
  removeFromCart,
  restoreCartItem,
  updateQuantity,
  useCart,
  useCartTotals,
} from '@/demo/state/cart'
import { toast } from '@/demo/state/toast'

import { ProductImage } from '../ProductImage'
import { ButtonLink } from '../ui/Button'
import { Drawer } from '../ui/Overlay'
import { QuantityStepper } from '../ui/QuantityStepper'
import { OPEN_CART_EVENT } from './events'

/** Side cart that slides in from the right. Opened with openCart(). */
export const CartDrawer = () => {
  const [open, setOpen] = useState(false)
  const cart = useCart()
  const totals = useCartTotals()
  const pathname = usePathname()

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener(OPEN_CART_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_CART_EVENT, onOpen)
  }, [])

  // Close when a link inside the cart moves to another page.
  const [openedOn, setOpenedOn] = useState(pathname)
  if (openedOn !== pathname) {
    setOpenedOn(pathname)
    if (open) setOpen(false)
  }

  const empty = cart.items.length === 0
  const progress = empty
    ? 0
    : Math.min(
        100,
        Math.round(
          ((FREE_SHIPPING_THRESHOLD - totals.freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) *
            100,
        ),
      )

  return (
    <Drawer
      className="w-[min(26rem,92vw)]"
      footer={
        empty ? undefined : (
          <div className="space-y-3">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatINR(totals.subtotal)}</dd>
              </div>
              {totals.discount ? (
                <div className="flex justify-between">
                  <dt className="text-muted">Discount</dt>
                  <dd className="text-success">−{formatINR(totals.discount)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd>{totals.shipping ? formatINR(totals.shipping) : 'Free'}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd>{formatINR(totals.total)}</dd>
              </div>
            </dl>
            <p className="text-xs text-muted">Inclusive of all taxes</p>
            <div className="grid grid-cols-2 gap-2">
              <ButtonLink fullWidth href="/cart" variant="outline">
                View cart
              </ButtonLink>
              <ButtonLink fullWidth href="/checkout">
                Checkout
              </ButtonLink>
            </div>
          </div>
        )
      }
      onOpenChange={setOpen}
      open={open}
      side="right"
      title={empty ? 'Your cart' : `Your cart (${totals.itemCount})`}
    >
      {empty ? (
        <div className="flex h-full flex-col items-center justify-center px-2 py-10 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-surface-alt text-brand-green-dark">
            <ShoppingCart aria-hidden className="size-7" />
          </span>
          <p className="mt-4 text-lg font-semibold">Your cart is empty</p>
          <p className="mt-1 text-sm text-muted">
            Browse water filters, softeners and solar products to get started.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <ButtonLink href="/aqua">Shop Aqua</ButtonLink>
            <ButtonLink href="/solar" variant="outline">
              Shop Solar
            </ButtonLink>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-4 rounded-[var(--radius-ui)] bg-surface-alt p-3">
            <p className="flex items-center gap-2 text-sm">
              <Truck aria-hidden className="size-4 shrink-0 text-brand-green-dark" />
              {totals.freeShippingRemaining > 0 ? (
                <span>
                  Add <strong>{formatINR(totals.freeShippingRemaining)}</strong> more for free
                  shipping
                </span>
              ) : (
                <span className="font-semibold text-brand-green-dark">You get free shipping</span>
              )}
            </p>
            <div
              aria-label="Progress to free shipping"
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={progress}
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
              role="progressbar"
            >
              <div
                className="h-full rounded-full bg-brand-green-dark transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-line">
            {cart.items.map((item) => (
              <li className="flex gap-3 py-3" key={item.key}>
                <Link className="w-20 shrink-0" href={`/product/${item.slug}`} tabIndex={-1}>
                  <ProductImage
                    alt={item.name}
                    className="border border-line"
                    division={item.division}
                    icon={getCategory(item.category)?.icon}
                    sizes="80px"
                    src={item.image}
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      className="line-clamp-2 text-sm font-medium hover:underline"
                      href={`/product/${item.slug}`}
                    >
                      {item.name}
                    </Link>
                    <button
                      aria-label={`Remove ${item.name}`}
                      className="-mt-2 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-ui)] text-muted hover:bg-surface-hover hover:text-danger"
                      onClick={() => {
                        const removed = removeFromCart(item.key)
                        if (removed)
                          toast.action(`${removed.item.name} removed`, 'Undo', () =>
                            restoreCartItem(removed.item, removed.index),
                          )
                      }}
                      type="button"
                    >
                      <Trash2 aria-hidden className="size-4" />
                    </button>
                  </div>
                  {item.variant ? <p className="text-xs text-muted">{item.variant}</p> : null}
                  {item.requiresSurvey ? (
                    <p className="text-xs text-muted">Site survey needed before installation</p>
                  ) : null}
                  <div className="flex items-center justify-between gap-2">
                    <QuantityStepper
                      max={item.stock}
                      onChange={(q) => updateQuantity(item.key, q)}
                      value={item.quantity}
                    />
                    <p className="font-semibold">{formatINR(item.price * item.quantity)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Drawer>
  )
}
