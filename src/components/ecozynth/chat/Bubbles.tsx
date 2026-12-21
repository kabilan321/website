'use client'

import { CheckCircle2, MessageCircle, Phone, ShoppingCart, Sun } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { formatINR } from '@/demo/format'
import { addToCart } from '@/demo/state/cart'
import { toast } from '@/demo/state/toast'
import { chatCartProduct } from '@/lib/chat-actions'

import { ProductImage } from '../ProductImage'
import { cn } from '../ui/cn'
import { track } from './analytics'
import type { BotMessage, ChatProduct, SolarEstimate } from './types'
import { EstimateNote } from '@/components/ecozynth/ui/EstimateNote'

const bubble = 'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed'

const isInternal = (url: string) => url.startsWith('/')

const LinkButton = ({ url, label }: { url: string; label: string }) =>
  isInternal(url) ? (
    <Link
      className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-surface-hover"
      href={url}
    >
      {label}
    </Link>
  ) : (
    <a
      className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-surface-hover"
      href={url}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  )

export const WhatsAppLink = ({
  url,
  label = 'Continue on WhatsApp',
}: {
  url: string
  label?: string
}) => (
  <a
    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-surface hover:bg-ink/90"
    href={url}
    onClick={() => track('whatsapp_click', { from: 'chat' })}
    rel="noopener noreferrer"
    target="_blank"
  >
    <MessageCircle aria-hidden className="size-4" />
    {label}
  </a>
)

export const CallLink = ({ url }: { url: string }) => (
  <a
    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink hover:bg-surface-hover"
    href={url}
  >
    <Phone aria-hidden className="size-4" />
    Call us
  </a>
)

export const UserBubble = ({ text }: { text: string }) => (
  <div className="flex justify-end">
    <p className={cn(bubble, 'rounded-br-md bg-ink text-surface')}>{text}</p>
  </div>
)

export const SystemNote = ({ text, tone }: { text: string; tone: 'error' | 'info' }) => (
  <p
    className={cn(
      'mx-auto max-w-[90%] rounded-[var(--radius-ui)] px-3 py-2 text-center text-xs',
      tone === 'error' ? 'bg-danger/10 text-danger' : 'bg-surface-alt text-muted',
    )}
    role={tone === 'error' ? 'alert' : undefined}
  >
    {text}
  </p>
)

const Stat = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => (
  <div className="rounded-[var(--radius-ui)] bg-surface px-2.5 py-2">
    <dt className="text-[11px] text-muted">{label}</dt>
    <dd
      className={cn(
        'text-sm',
        strong ? 'font-semibold text-brand-green-dark' : 'font-medium text-ink',
      )}
    >
      {value}
    </dd>
  </div>
)

export const EstimateCard = ({
  estimate,
  note,
  onBook,
}: {
  estimate: SolarEstimate
  note: string
  onBook: (() => void) | null
}) => {
  const quoteUrl = `/solar-quote?kw=${estimate.system_kw}&bill=${estimate.monthly_bill}`
  return (
    <div className="w-full rounded-[var(--radius-card)] border border-solar/40 bg-solar-50 p-3.5">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-solar text-surface">
          <Sun aria-hidden className="size-5" />
        </span>
        <div>
          <p className="font-heading text-2xl font-bold text-ink">{estimate.system_kw} kW</p>
          <p className="text-xs text-muted">Recommended rooftop system (estimate)</p>
        </div>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-1.5">
        <Stat label="Panels" value={`${estimate.panel_count} panels`} />
        <Stat
          label="Roof area needed"
          value={`${estimate.roof_area_sqft.toLocaleString('en-IN')} sq ft`}
        />
        <Stat label="Estimated cost*" value={formatINR(estimate.system_cost)} />
        <Stat
          label="PM Surya Ghar subsidy"
          value={estimate.subsidy ? `− ${formatINR(estimate.subsidy)}` : 'Not applicable'}
        />
        <Stat label="Net cost*" strong value={formatINR(estimate.net_cost)} />
        <Stat label="You save*" strong value={`${formatINR(estimate.monthly_savings)}/month`} />
        <Stat label="Payback" value={`${estimate.payback_years} years`} />
        <Stat
          label={`${estimate.lifetime_years}-year savings`}
          strong
          value={formatINR(estimate.lifetime_savings)}
        />
      </dl>
      <p className="mt-2 text-xs text-muted">{note}</p>
      <EstimateNote className="mt-1 text-xs" />
      {onBook ? (
        <button
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-green-dark px-4 text-sm font-semibold text-surface hover:bg-brand-green"
          onClick={onBook}
          type="button"
        >
          Book free survey
        </button>
      ) : (
        <Link
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-green-dark px-4 text-sm font-semibold text-surface hover:bg-brand-green"
          href={quoteUrl}
        >
          Get exact quote
        </Link>
      )}
    </div>
  )
}

const AddFromChat = ({ product }: { product: ChatProduct }) => {
  const [busy, setBusy] = useState(false)
  return (
    <button
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand-green-dark px-3 text-xs font-semibold text-surface hover:bg-brand-green disabled:opacity-60"
      disabled={busy}
      onClick={async () => {
        setBusy(true)
        const full = await chatCartProduct(product.handle).catch(() => null)
        setBusy(false)
        if (!full) {
          toast.error('Could not add this item. Please open the product page.')
          return
        }
        if (addToCart(full, 1) > 0) toast.success(`${product.title} added to cart`)
        else toast.error('Sorry, this item is out of stock.')
      }}
      type="button"
    >
      <ShoppingCart aria-hidden className="size-3.5" />
      {busy ? 'Adding…' : 'Add to cart'}
    </button>
  )
}

export const ProductCards = ({ products }: { products: ChatProduct[] }) => (
  <ul
    className="-mx-1 flex w-full snap-x gap-2 overflow-x-auto px-1 pb-1"
    aria-label="Suggested products"
  >
    {products.map((p) => (
      <li
        className="flex w-44 shrink-0 snap-start flex-col rounded-[var(--radius-card)] border border-line bg-surface p-2"
        key={p.handle}
      >
        <ProductImage
          alt={p.title}
          division={p.division}
          sizes="176px"
          src={p.thumbnail ?? undefined}
        />
        <p className="mt-2 line-clamp-2 text-sm font-medium text-ink">{p.title}</p>
        {p.note ? <p className="text-xs text-muted">{p.note}</p> : null}
        <p className="mt-1 text-sm font-semibold text-ink">
          {p.price === null ? 'Price on request' : formatINR(p.price)}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          <Link
            className="inline-flex min-h-11 items-center rounded-full border border-line px-3 text-xs font-semibold text-ink hover:bg-surface-hover"
            href={p.url}
          >
            View
          </Link>
          {p.division === 'aqua' && p.price !== null ? <AddFromChat product={p} /> : null}
        </div>
      </li>
    ))}
  </ul>
)

export const BotBubble = ({
  message,
  onBook,
  onClose,
}: {
  message: BotMessage
  onBook: (() => void) | null
  onClose: () => void
}) => {
  switch (message.type) {
    case 'text':
      return (
        <div className="flex flex-col items-start gap-2">
          <p
            className={cn(
              bubble,
              'whitespace-pre-line rounded-bl-md bg-surface text-ink shadow-sm ring-1 ring-line',
            )}
          >
            {message.text}
          </p>
          {message.links?.length ? (
            <div className="flex flex-wrap gap-2">
              {message.links.map((l) => (
                <LinkButton key={l.url} label={l.label} url={l.url} />
              ))}
            </div>
          ) : null}
        </div>
      )
    case 'estimate_card':
      return <EstimateCard estimate={message.estimate} note={message.note} onBook={onBook} />
    case 'product_cards':
      return <ProductCards products={message.products} />
    case 'summary':
      return (
        <div className="w-full rounded-[var(--radius-card)] border border-line bg-surface p-3.5">
          <p className="font-heading text-sm font-semibold text-ink">{message.title}</p>
          <dl className="mt-2 space-y-1.5 text-sm">
            {message.rows.map((r) => (
              <div className="flex justify-between gap-3" key={r.label}>
                <dt className="text-muted">{r.label}</dt>
                <dd className="text-right font-medium text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )
    case 'handoff':
      return (
        <div className="flex flex-col items-start gap-2">
          <p className={cn(bubble, 'rounded-bl-md bg-surface text-ink shadow-sm ring-1 ring-line')}>
            {message.text}
          </p>
          <div className="flex flex-wrap gap-2">
            <WhatsAppLink label="Chat on WhatsApp" url={message.whatsapp_url} />
            <CallLink url={message.call_url} />
          </div>
        </div>
      )
    case 'success':
      return (
        <div className="w-full rounded-[var(--radius-card)] border border-line bg-surface p-4 text-center shadow-sm">
          <CheckCircle2 aria-hidden className="mx-auto size-10 text-brand-green-dark" />
          <p className="mt-2 font-heading text-lg font-semibold text-ink">{message.title}</p>
          <p className="mt-1 text-sm text-ink">
            Your reference: <strong className="font-mono tracking-wide">{message.reference}</strong>
          </p>
          <div className="mt-3 text-left">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              What happens next
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink">
              {message.next_steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <WhatsAppLink url={message.whatsapp_url} />
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink hover:bg-surface-hover"
              onClick={onClose}
              type="button"
            >
              Close
            </button>
          </div>
        </div>
      )
  }
}
