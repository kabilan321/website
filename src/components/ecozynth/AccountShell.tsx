import {
  LayoutDashboard,
  MapPin,
  Package,
  ShieldCheck,
  UserRound,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { Container } from './ui/layout'

export const accountNav: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Overview', href: '/account', icon: LayoutDashboard },
  { label: 'Orders', href: '/account/orders', icon: Package },
  { label: 'Addresses', href: '/account/addresses', icon: MapPin },
  { label: 'Warranties', href: '/account/warranties', icon: ShieldCheck },
  { label: 'Service requests', href: '/account/service-requests', icon: Wrench },
  { label: 'Profile', href: '/account/profile', icon: UserRound },
]

/** Account frame: sidebar on desktop, horizontal scrollable tabs on mobile. */
export const AccountShell = ({
  title,
  current,
  children,
}: {
  title: string
  /** href of the active nav item */
  current: string
  children: ReactNode
}) => (
  <>
    <Container className="pt-8 pb-16 sm:pt-12">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Account">
          <ul className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
            {accountNav.map((item) => {
              const active = item.href === current
              return (
                <li className="shrink-0" key={item.href}>
                  <Link
                    aria-current={active ? 'page' : undefined}
                    className={
                      'flex min-h-11 items-center gap-2.5 rounded-[var(--radius-ui)] px-3 text-sm font-medium whitespace-nowrap ' +
                      (active
                        ? 'bg-brand-green-light text-brand-green-dark'
                        : 'border border-line text-ink hover:bg-surface-hover lg:border-0')
                    }
                    href={item.href}
                  >
                    <item.icon
                      aria-hidden
                      className={'size-4 ' + (active ? 'text-brand-green-dark' : 'text-ink/50')}
                    />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="min-w-0">
          <h1 className="mb-6 text-2xl font-semibold sm:text-3xl">{title}</h1>
          {children}
        </div>
      </div>
    </Container>
  </>
)
