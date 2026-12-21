import { CalendarClock } from 'lucide-react'
import type { Metadata } from 'next'

import { AccountShell } from '@/components/ecozynth/AccountShell'
import { Badge, type BadgeTone } from '@/components/ecozynth/ui/Badge'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { mockServiceRequests, type MockServiceRequest } from '@/demo/data/orders'
import { formatDate } from '@/demo/format'

export const metadata: Metadata = { title: 'My Service Requests' }

const tone: Record<MockServiceRequest['status'], BadgeTone> = {
  Open: 'warning',
  Scheduled: 'info',
  Closed: 'success',
}

export default function ServiceRequestsPage() {
  return (
    <AccountShell current="/account/service-requests" title="Service requests">
      <ul className="space-y-3">
        {mockServiceRequests.map((r) => (
          <li key={r.id}>
            <Card className="flex flex-wrap items-start justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{r.type}</p>
                <p className="text-sm text-ink/80">{r.product}</p>
                <p className="mt-1 text-sm text-muted">
                  {r.id} · Raised {formatDate(r.raisedOn)}
                </p>
                {r.visitOn ? (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-brand-green-light px-2 py-1 text-sm font-medium text-brand-green-dark">
                    <CalendarClock aria-hidden className="size-4" />
                    Visit on {formatDate(r.visitOn)}
                  </p>
                ) : null}
              </div>
              <Badge tone={tone[r.status]}>{r.status}</Badge>
            </Card>
          </li>
        ))}
      </ul>
      <ButtonLink className="mt-6" href="/service-request">
        New request
      </ButtonLink>
    </AccountShell>
  )
}
