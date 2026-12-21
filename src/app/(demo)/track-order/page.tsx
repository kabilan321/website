import { PackageSearch, SearchX } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { PageShell } from '@/components/ecozynth/blocks'
import { OrderTimeline, statusTone } from '@/components/ecozynth/OrderTimeline'
import { Badge } from '@/components/ecozynth/ui/Badge'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { CONTACT } from '@/demo/config'
import { mockOrders } from '@/demo/data/orders'

export const metadata: Metadata = { title: 'Track Order' }

const inputClass =
  'min-h-11 w-full rounded-[var(--radius-ui)] border border-line bg-surface px-3 text-base text-ink placeholder:text-muted focus:border-brand-green-dark focus:ring-2 focus:ring-brand-green-light focus:outline-none'

export default async function TrackOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; contact?: string }>
}) {
  const { id, contact } = await searchParams
  const query = id?.trim().toUpperCase() ?? ''
  const searched = query !== ''
  // Demo: looks up the sample orders. With real orders this becomes an order lookup by ID + phone/email.
  const order = searched ? mockOrders.find((o) => o.id === query) : undefined

  return (
    <PageShell
      description="Enter the order ID from your confirmation SMS or email to see where your order is."
      title="Track your order"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card className="h-fit p-5 sm:p-6">
          <form action="/track-order" className="space-y-4" method="get">
            <div>
              <label className="mb-1.5 block text-sm font-medium" htmlFor="track-id">
                Order ID <span className="text-danger">*</span>
              </label>
              <input
                autoComplete="off"
                className={inputClass}
                defaultValue={id ?? ''}
                id="track-id"
                name="id"
                placeholder="e.g. EZ103877"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium" htmlFor="track-contact">
                Phone or email <span className="text-danger">*</span>
              </label>
              <input
                className={inputClass}
                defaultValue={contact ?? ''}
                id="track-contact"
                name="contact"
                required
              />
            </div>
            <button className={buttonClasses({ fullWidth: true })} type="submit">
              Track order
            </button>
          </form>
        </Card>

        <Card className="p-5 sm:p-6">
          {!searched ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-green-light text-brand-green-dark">
                <PackageSearch aria-hidden className="size-7" />
              </span>
              <h2 className="mt-4 font-semibold">Your order status will appear here</h2>
              <p className="mt-1 max-w-sm text-sm text-muted">
                Enter your order ID and the phone number or email you used at checkout. Logged in?
                See every order under{' '}
                <Link className="text-brand-green-dark underline" href="/account/orders">
                  My account
                </Link>
                .
              </p>
            </div>
          ) : order ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold">Order {order.id}</h2>
                <Badge tone={statusTone[order.status]}>{order.status}</Badge>
              </div>
              <p className="mt-1 mb-5 text-sm text-muted">
                {order.courier} · Tracking {order.trackingNumber}
              </p>
              <OrderTimeline order={order} />
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-surface-alt text-muted">
                <SearchX aria-hidden className="size-7" />
              </span>
              <h2 className="mt-4 font-semibold">We could not find order {query}</h2>
              <p className="mt-1 max-w-sm text-sm text-muted">
                Check the order ID in your confirmation SMS or email, or call us on{' '}
                <a className="text-brand-green-dark underline" href={CONTACT.phoneHref}>
                  {CONTACT.phoneDisplay}
                </a>{' '}
                and we will help.
              </p>
            </div>
          )}
        </Card>
      </div>
    </PageShell>
  )
}
