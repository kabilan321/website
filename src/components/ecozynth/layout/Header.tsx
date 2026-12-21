'use client'

import { ChevronDown, ClipboardCheck, Menu, Search, ShoppingCart, User, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { headerNav, type NavItem } from '@/demo/routes'
import { useAuth } from '@/demo/state/auth'
import { useCartTotals } from '@/demo/state/cart'

import { openAuth } from '../auth/events'
import { openCart } from '../cart/events'
import { openLeadForm } from '../leads/events'
import { Logo } from '../Logo'
import { cn } from '../ui/cn'
import { Container } from '../ui/layout'
import { MobileMenu } from './MobileMenu'
import { SearchBox } from './SearchBox'

/**
 * Open state tied to the path it was opened on: navigating to another page
 * closes menus automatically, without an effect.
 */
const usePathScopedState = <T extends string>() => {
  const pathname = usePathname()
  const [state, setState] = useState<{ value: T; path: string } | null>(null)
  const value = state && state.path === pathname ? state.value : null
  const set = (next: T | null) => setState(next ? { value: next, path: pathname } : null)
  return [value, set] as const
}

const isActive = (pathname: string, item: NavItem) =>
  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)

/* ------------------------------------------------------------------ */
/* Desktop navigation with dropdowns                                   */
/* ------------------------------------------------------------------ */

const DesktopNav = ({ overlay }: { overlay: boolean }) => {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = usePathScopedState<string>()
  const navRef = useRef<HTMLElement>(null)

  // Close on outside click and on Escape.
  useEffect(() => {
    if (!openMenu) return
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [openMenu, setOpenMenu])

  return (
    <nav aria-label="Main" className="hidden lg:block" ref={navRef}>
      <ul className="flex items-center gap-1 xl:gap-3">
        {headerNav.map((item) => {
          const active = isActive(pathname, item)
          const linkClass = cn(
            'inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-ui)] px-2.5 text-[0.95rem] leading-none font-medium whitespace-nowrap transition-colors xl:px-3',
            overlay ? 'hover:bg-surface/15' : 'hover:bg-surface-hover',
            active
              ? overlay
                ? 'text-brand-green'
                : 'text-brand-green-dark'
              : overlay
                ? 'text-surface'
                : 'text-ink',
          )
          if (!item.children) {
            return (
              <li key={item.label}>
                <Link
                  aria-current={active ? 'page' : undefined}
                  className={linkClass}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            )
          }
          const open = openMenu === item.label
          const menuId = `menu-${item.label.toLowerCase()}`
          return (
            <li className="relative" key={item.label}>
              <button
                aria-controls={menuId}
                aria-expanded={open}
                className={linkClass}
                onClick={() => setOpenMenu(open ? null : item.label)}
                type="button"
              >
                {item.label}
                <ChevronDown
                  aria-hidden
                  className={cn('size-4 transition-transform', open && 'rotate-180')}
                />
              </button>
              {open ? (
                <ul
                  className="absolute top-full left-0 z-50 mt-1 w-64 rounded-[var(--radius-card)] border border-line bg-surface p-2 shadow-sm"
                  id={menuId}
                >
                  {item.children.map((child) => (
                    <li key={child.href + child.label}>
                      <Link
                        className="flex min-h-10 items-center rounded-[var(--radius-ui)] px-3 text-sm hover:bg-surface-hover"
                        href={child.href}
                        onClick={() => setOpenMenu(null)}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile menu trigger (full-screen menu lives in MobileMenu.tsx)      */
/* ------------------------------------------------------------------ */

const MobileNav = ({ overlay }: { overlay: boolean }) => {
  const [open, setOpen] = usePathScopedState<'open'>()
  return (
    <>
      <button
        aria-expanded={open === 'open'}
        aria-label="Open menu"
        className={cn(
          '-ml-2 inline-flex size-11 items-center justify-center rounded-[var(--radius-ui)] lg:hidden',
          overlay ? 'text-surface hover:bg-surface/15' : 'hover:bg-surface-hover',
        )}
        onClick={() => setOpen('open')}
        type="button"
      >
        <Menu aria-hidden className="size-6" />
      </button>
      <MobileMenu onOpenChange={(next) => setOpen(next ? 'open' : null)} open={open === 'open'} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const iconButtonBase =
  'relative inline-flex size-11 items-center justify-center rounded-[var(--radius-ui)] transition-colors'

/** True once the page has scrolled past the top few pixels. */
const useScrolled = (offset = 24) => {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [offset])
  return scrolled
}

export const Header = () => {
  const user = useAuth()
  const { itemCount } = useCartTotals()
  const [searchOpen, setSearchOpen] = usePathScopedState<'open'>()
  const pathname = usePathname()
  const scrolled = useScrolled()
  // On the home page the header sits see-through on top of the hero photo
  // until the visitor scrolls (or opens search).
  const overlay = pathname === '/' && !scrolled && !searchOpen
  const iconButton = cn(
    iconButtonBase,
    overlay ? 'text-surface hover:bg-surface/15' : 'text-ink hover:bg-surface-hover',
  )

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        overlay ? 'border-surface/15 bg-transparent' : 'border-line bg-surface',
      )}
    >
      <Container className="flex h-14 items-center gap-1 sm:gap-2 lg:h-16">
        <MobileNav overlay={overlay} />
        {/* Mobile/tablet: logo centred in the space between the menu button and the icons */}
        <div className="flex min-w-0 flex-1 justify-center lg:hidden">
          <Logo light={overlay} priority size="sm" />
        </div>
        <Logo className="mr-4 hidden lg:inline-flex xl:mr-10" light={overlay} priority size="md" />
        <DesktopNav overlay={overlay} />

        <div className="flex items-center gap-0 sm:gap-1 lg:ml-auto">
          <SearchBox
            className="hidden xl:block xl:w-60 2xl:w-72"
            tone={overlay ? 'glass' : 'default'}
          />
          <button
            aria-expanded={searchOpen === 'open'}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            className={cn(iconButton, 'xl:hidden')}
            onClick={() => setSearchOpen(searchOpen ? null : 'open')}
            type="button"
          >
            {searchOpen ? (
              <X aria-hidden className="size-5" />
            ) : (
              <Search aria-hidden className="size-5" />
            )}
          </button>
          {user ? (
            <Link aria-label={`My account (${user.name})`} className={iconButton} href="/account">
              <User aria-hidden className="size-5" />
            </Link>
          ) : (
            <button
              aria-haspopup="dialog"
              aria-label="Log in or register"
              className={iconButton}
              onClick={() => openAuth('login')}
              type="button"
            >
              <User aria-hidden className="size-5" />
            </button>
          )}
          <button
            aria-haspopup="dialog"
            aria-label={`Open cart, ${itemCount} items`}
            className={iconButton}
            onClick={openCart}
            type="button"
          >
            <ShoppingCart aria-hidden className="size-5" />
            {itemCount > 0 ? (
              <span className="absolute top-1 right-1 inline-flex min-w-5 items-center justify-center rounded-full bg-brand-green-dark px-1 text-xs leading-5 font-semibold text-surface">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            ) : null}
          </button>
          <button
            className="ml-2 hidden min-h-11 items-center gap-2 rounded-[var(--radius-ui)] bg-brand-green-dark px-4 text-sm font-semibold whitespace-nowrap text-surface transition-colors hover:bg-brand-green lg:inline-flex"
            onClick={() => openLeadForm({ kind: 'survey' })}
            type="button"
          >
            <ClipboardCheck aria-hidden className="size-4" />
            Free site survey
          </button>
        </div>
      </Container>

      {searchOpen ? (
        <div className="border-t border-line xl:hidden">
          <Container className="py-2">
            <SearchBox autoFocus onNavigate={() => setSearchOpen(null)} />
          </Container>
        </div>
      ) : null}
    </header>
  )
}
