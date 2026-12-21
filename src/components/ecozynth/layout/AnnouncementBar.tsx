'use client'

import { Truck, X } from 'lucide-react'
import Link from 'next/link'

import { FREE_SHIPPING_THRESHOLD } from '@/demo/config'
import { formatINR } from '@/demo/format'
import { dismissAnnouncement, useAnnouncementDismissed } from '@/demo/state/session'

/** One-line dismissible bar. Dismissal is remembered for the browser session. */
export const AnnouncementBar = () => {
  const dismissed = useAnnouncementDismissed()
  if (dismissed) return null

  return (
    <div className="bg-brand-slate-dark text-surface">
      <div className="mx-auto flex max-w-[1440px] items-center gap-2 pr-1 pl-4 sm:pl-6 lg:pl-10 xl:pl-12">
        {/* The whole line links to the Aqua shop, so it is easy to tap on phones */}
        <Link
          className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 text-[13px] sm:text-sm"
          href="/aqua"
        >
          <Truck aria-hidden className="size-4 shrink-0 text-brand-green" />
          <span className="truncate">
            Free shipping on Aqua orders above {formatINR(FREE_SHIPPING_THRESHOLD)}
            <span className="hidden sm:inline">
              {' · '}
              <span className="underline underline-offset-2">Shop Aqua</span>
            </span>
          </span>
        </Link>
        <button
          aria-label="Dismiss announcement"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-ui)] hover:bg-brand-slate"
          onClick={dismissAnnouncement}
          type="button"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  )
}
