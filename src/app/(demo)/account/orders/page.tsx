import type { Metadata } from 'next'
import Link from 'next/link'

import { AccountShell } from '@/components/ecozynth/AccountShell'
import { statusTone } from '@/components/ecozynth/OrderTimeline'
import { ProductImage } from '@/components/ecozynth/ProductImage'
import { Badge } from '@/components/ecozynth/ui/Badge'
import { buttonClasses } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { mockOrders, orderItemImage } from '@/demo/data/orders'
import type { Order } from '@/demo/data/types'
import { formatDate, formatINR } from '@/demo/format'

export const metadata: Metadata = { title: 'My Orders' }

/** First item's name, plus "and N more" when the order has several lines. */
const itemSummary = (order: Order) => {
  const [first, ...more] = order.items
  return more.length ? `${first.name} and ${more.length} more` : first.name
}

const Thumb = ({ order }: { order: Order }) => (
  <ProductImage
    alt=""
    className="size-14 shrink-0 border border-line"
    division={order.items[0].division}
    sizes="56px"
    src={orderItemImage(order.items[0].productSlug)}
  />
)

export default function OrdersPage() {
  return (
    <AccountShell current="/account/orders" title="My orders">
      {/* Cards on mobile */}
      <ul className="space-y-3 md:hidden">
        {mockOrders.map((order) => (
          <li key={order.id}>
            <Link href={`/account/orders/${order.id}`}>
              <Card className="flex gap-3 p-4 hover:border-brand-slate">
                <Thumb order={order} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">#{order.id}</span>
                    <Badge tone={statusTone[order.status]}>{order.status}</Badge>
                  </div>
                  <p className="mt-1 truncate text-sm">{itemSummary(order)}</p>
                  <p className="text-sm text-muted">
                    {formatDate(order.placedOn)} · {formatINR(order.total)}
                  </p>
                </div>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      {/* Table on desktop */}
      <div className="hidden overflow-x-auto rounded-[var(--radius-card)] border border-line md:block">
        <table className="w-full text-sm">
          <thead className="bg-surface-alt text-left text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr className="border-t border-line" key={order.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Thumb order={order} />
                    <div className="min-w-0">
                      <p className="font-medium">{itemSummary(order)}</p>
                      <p className="text-muted">#{order.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(order.placedOn)}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatINR(order.total)}</td>
                <td className="px-4 py-3">
                  <Badge tone={statusTone[order.status]}>{order.status}</Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    className={buttonClasses({ variant: 'outline', size: 'sm' })}
                    href={`/account/orders/${order.id}`}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AccountShell>
  )
}
