'use client'

import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  Lock,
  TicketPercent,
  Trash2,
  Truck,
} from 'lucide-react'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'

import { DELIVERY_DAYS } from '@/demo/config'
import { getCategory } from '@/demo/data/categories'
import { formatINR } from '@/demo/format'
import {
  applyCoupon,
  removeCoupon,
  removeFromCart,
  restoreCartItem,
  updateQuantity,
  useCart,
  useCartTotals,
} from '@/demo/state/cart'
import { useHydrated } from '@/demo/state/store'
import { toast } from '@/demo/state/toast'

import { ProductImage } from './ProductImage'
import { ButtonLink } from './ui/Button'
import { Card } from './ui/layout'
import { QuantityStepper } from './ui/QuantityStepper'

/** Adds working days to today (Sundays skipped), for a delivery estimate. */
const deliveryDate = (days: number) => {
  const date = new Date()
  let added = 0
  while (added < days) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0) added += 1
  }
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

/** Coupon code box inside the order summary. */
const CouponBox = () => {
  const cart = useCart()
  const totals = useCartTotals()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (cart.coupon) {
    return (
      <div className="mt-4 flex items-center justify-between gap-3 rounded-[var(--radius-ui)] bg-brand-green-light px-3 py-2 text-sm">
        <span className="flex items-center gap-2">
          <TicketPercent aria-hidden className="size-4 text-brand-green-dark" />
          <span>
            <strong>{cart.coupon}</strong> applied
            {totals.couponLabel ? ` · ${totals.couponLabel}` : ''}
          </span>
        </span>
        <button
          className="text-muted underline hover:text-ink"
          onClick={removeCoupon}
          type="button"
        >
          Remove
        </button>
      </div>
    )
  }

  return (
    <form
      className="mt-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const result = applyCoupon(code)
        setError(result.ok ? null : result.error)
        if (result.ok) setCode('')
      }}
    >
      <label className="text-sm font-medium" htmlFor="coupon-code">
        Coupon code
      </label>
      <div className="mt-1 flex gap-2">
        <input
          className="min-h-11 w-full min-w-0 rounded-[var(--radius-ui)] border border-line bg-surface px-3 text-base uppercase placeholder:normal-case focus:border-brand-green-dark focus:outline-none"
          id="coupon-code"
          onChange={(e) => {
            setCode(e.target.value)
            setError(null)
          }}
          placeholder="Enter code"
          value={code}
        />
        <button
          className="min-h-11 shrink-0 rounded-[var(--radius-ui)] border border-line px-4 text-sm font-semibold hover:bg-surface-hover"
          type="submit"
        >
          Apply
        </button>
      </div>
      {error ? (
        <p className="mt-1 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}

/** Order totals box (used on cart and checkout). */
export const OrderSummary = ({
  showCheckout = false,
  showItems = false,
  footer,
}: {
  showCheckout?: boolean
  /** Checkout: list the items with photos at the top. */
  showItems?: boolean
  /** Extra content at the bottom, e.g. the Place order button. */
  footer?: ReactNode
}) => {
  const cart = useCart()
  const totals = useCartTotals()
  const savings = totals.mrpSavings + totals.discount
  const hasAqua = cart.items.some((item) => item.division === 'aqua')

  return (
    <Card className="p-4 sm:p-5">
      <h2 className="mb-3 text-lg font-semibold">Order summary</h2>
      {showItems && cart.items.length ? (
        <ul className="mb-4 space-y-3 border-b border-line pb-4">
          {cart.items.map((item) => (
            <li className="flex items-center gap-3 text-sm" key={item.key}>
              <div className="w-12 shrink-0">
                <ProductImage
                  alt=""
                  className="border border-line"
                  division={item.division}
                  icon={getCategory(item.category)?.icon}
                  sizes="48px"
                  src={item.image}
                />
              </div>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2">{item.name}</span>
                <span className="text-muted">Qty {item.quantity}</span>
              </span>
              <span className="shrink-0 font-medium">{formatINR(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal ({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'})</dt>
          <dd>{formatINR(totals.subtotal)}</dd>
        </div>
        {totals.discount ? (
          <div className="flex justify-between">
            <dt className="text-muted">Coupon discount</dt>
            <dd className="text-brand-green-dark">−{formatINR(totals.discount)}</dd>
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
      <p className="mt-2 text-xs text-muted">Inclusive of all taxes</p>
      {savings > 0 ? (
        <p className="mt-3 rounded-[var(--radius-ui)] bg-brand-green-light px-3 py-2 text-sm font-medium text-brand-green-dark">
          You save {formatINR(savings)} on this order
        </p>
      ) : null}
      {totals.freeShippingRemaining > 0 ? (
        <p className="mt-3 text-sm">
          Add {formatINR(totals.freeShippingRemaining)} more for free shipping.
        </p>
      ) : null}
      {hasAqua ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted">
          <Truck aria-hidden className="size-4 shrink-0 text-brand-green-dark" />
          Aqua items delivered by {deliveryDate(DELIVERY_DAYS.standard.min)} –{' '}
          {deliveryDate(DELIVERY_DAYS.standard.max)}
        </p>
      ) : null}
      {totals.hasSolarKit ? (
        <p className="mt-3 flex items-start gap-2 text-sm text-muted">
          <ClipboardCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-green-dark" />
          Solar systems are installed after a free site survey. We will call you to plan it.
        </p>
      ) : null}
      <CouponBox />
      {showCheckout ? (
        <>
          <ButtonLink className="mt-4" fullWidth href="/checkout" size="lg">
            Proceed to checkout
          </ButtonLink>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted">
            <li className="flex items-center gap-1.5">
              <Lock aria-hidden className="size-3.5 text-brand-green-dark" /> Secure payment
            </li>
            <li className="flex items-center gap-1.5">
              <FileText aria-hidden className="size-3.5 text-brand-green-dark" /> GST invoice
            </li>
          </ul>
        </>
      ) : null}
      {footer}
    </Card>
  )
}

/** Cart line items (dummy cart stored in the browser). */
export const CartView = () => {
  const hydrated = useHydrated()
  const cart = useCart()

  if (!hydrated) return <p className="text-muted">Loading cart…</p>

  if (cart.items.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-lg font-semibold">Your cart is empty</p>
        <p className="mt-1 text-muted">
          Browse water filters, softeners and solar products to get started.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/aqua">Shop Aqua</ButtonLink>
          <ButtonLink href="/solar" variant="outline">
            Shop Solar
          </ButtonLink>
        </div>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0">
        <ul className="divide-y divide-line rounded-[var(--radius-card)] border border-line">
          {cart.items.map((item) => (
            <li className="flex gap-3 p-3 sm:gap-4 sm:p-4" key={item.key}>
              <div className="w-20 shrink-0 sm:w-24">
                <ProductImage
                  alt={item.name}
                  className="border border-line"
                  division={item.division}
                  icon={getCategory(item.category)?.icon}
                  sizes="96px"
                  src={item.image}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link className="font-medium hover:underline" href={`/product/${item.slug}`}>
                      {item.name}
                    </Link>
                    {item.variant ? <p className="text-sm text-muted">{item.variant}</p> : null}
                    {item.requiresSurvey ? (
                      <p className="text-sm text-muted">Site survey required before installation</p>
                    ) : null}
                  </div>
                  <p className="shrink-0 font-semibold">{formatINR(item.price * item.quantity)}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <QuantityStepper
                    max={item.stock}
                    onChange={(q) => updateQuantity(item.key, q)}
                    value={item.quantity}
                  />
                  <button
                    className="inline-flex min-h-11 items-center gap-1 px-2 text-sm text-muted hover:text-danger"
                    onClick={() => {
                      const removed = removeFromCart(item.key)
                      if (removed)
                        toast.action(`${removed.item.name} removed`, 'Undo', () =>
                          restoreCartItem(removed.item, removed.index),
                        )
                    }}
                    type="button"
                  >
                    <Trash2 aria-hidden className="size-4" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-green-dark hover:underline"
          href="/aqua"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Continue shopping
        </Link>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary showCheckout />
      </div>
    </div>
  )
}
