import type { Metadata } from 'next'

import { AccountShell } from '@/components/ecozynth/AccountShell'
import { Badge } from '@/components/ecozynth/ui/Badge'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { mockWarranties } from '@/demo/data/orders'
import { formatDate } from '@/demo/format'

export const metadata: Metadata = { title: 'My Warranties' }

export default function WarrantiesPage() {
  return (
    <AccountShell current="/account/warranties" title="My warranties">
      <ul className="space-y-3">
        {mockWarranties.map((w) => (
          <li key={w.id}>
            <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{w.product}</p>
                <p className="text-sm text-muted">
                  {w.id} · {w.active ? 'Covered until' : 'Ended on'} {formatDate(w.until)}
                </p>
              </div>
              <Badge tone={w.active ? 'success' : 'neutral'}>
                {w.active ? 'Active' : 'Expired'}
              </Badge>
            </Card>
          </li>
        ))}
      </ul>
      <ButtonLink className="mt-6" href="/service-request">
        Raise a service request
      </ButtonLink>
    </AccountShell>
  )
}
