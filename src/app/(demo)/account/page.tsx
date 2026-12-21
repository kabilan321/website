import { ArrowRight, Package, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { AccountShell } from '@/components/ecozynth/AccountShell'
import { AccountGreeting } from '@/components/ecozynth/AccountWidgets'
import { statusTone } from '@/components/ecozynth/OrderTimeline'
import { ProductImage } from '@/components/ecozynth/ProductImage'
import { Badge } from '@/components/ecozynth/ui/Badge'
import { Card } from '@/components/ecozynth/ui/layout'
import { mockOrders, mockServiceRequests, mockWarranties, orderItemImage } from '@/demo/data/orders'
import { formatDate, formatINR } from '@/demo/format'

export const metadata: Metadata = { title: 'My Account' }

/** One summary card: icon + title on top, content, and a link to the full page. */
const Summary = ({
  icon: SummaryIcon,
  title,
  href,
  linkLabel,
  children,
}: {
  icon: LucideIcon
  title: string
  href: string
  linkLabel: string
  children: ReactNode
}) => (
  <Card className="flex flex-col p-5">
    <h2 className="flex items-center gap-2 font-semibold">
      <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-green-light text-brand-green-dark">
        <SummaryIcon aria-hidden className="size-4" />
      </span>
      {title}
    </h2>
    <div className="mt-4 flex-1">{children}</div>
    <Link
      className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-green-dark hover:underline"
      href={href}
    >
      {linkLabel}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  </Card>
)

export default function AccountOverviewPage() {
  const recent = mockOrders[0]
  const first = recent.items[0]
  const activeWarranties = mockWarranties.filter((w) => w.active)
  const nextExpiry = [...activeWarranties].sort((a, b) => a.until.localeCompare(b.until))[0]
  const openRequests = mockServiceRequests.filter((r) => r.status !== 'Closed')
  const nextVisit = openRequests.find((r) => r.visitOn)

  return (
    <AccountShell current="/account" title="My account">
      <AccountGreeting />
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Summary
          href={`/account/orders/${recent.id}`}
          icon={Package}
          linkLabel="View order"
          title="Recent order"
        >
          <div className="flex gap-3">
            <ProductImage
              alt=""
              className="size-14 shrink-0 border border-line"
              division={first.division}
              sizes="56px"
              src={orderItemImage(first.productSlug)}
            />
            <div className="min-w-0">
              <p className="truncate font-medium">{first.name}</p>
              <p className="text-sm text-muted">
                #{recent.id} · {formatDate(recent.placedOn)}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <Badge tone={statusTone[recent.status]}>{recent.status}</Badge>
                <span className="text-sm font-medium">{formatINR(recent.total)}</span>
              </div>
            </div>
          </div>
        </Summary>

        <Summary
          href="/account/warranties"
          icon={ShieldCheck}
          linkLabel="All warranties"
          title="Warranties"
        >
          <p className="font-heading text-3xl font-semibold">{activeWarranties.length}</p>
          <p className="text-sm text-muted">
            {activeWarranties.length === 1 ? 'active warranty' : 'active warranties'}
          </p>
          {nextExpiry ? (
            <p className="mt-2 text-sm">
              {nextExpiry.product}: covered until {formatDate(nextExpiry.until)}
            </p>
          ) : null}
        </Summary>

        <Summary
          href="/account/service-requests"
          icon={Wrench}
          linkLabel="All requests"
          title="Service requests"
        >
          <p className="font-heading text-3xl font-semibold">{openRequests.length}</p>
          <p className="text-sm text-muted">
            {openRequests.length === 1 ? 'open request' : 'open requests'}
          </p>
          {nextVisit?.visitOn ? (
            <p className="mt-2 text-sm">
              {nextVisit.type} visit on {formatDate(nextVisit.visitOn)}
            </p>
          ) : null}
        </Summary>
      </div>
    </AccountShell>
  )
}
