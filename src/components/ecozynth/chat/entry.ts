import type { ChatEntry } from './types'

/** Which conversation a page starts with. */
export function entryForPath(pathname: string): { entry: ChatEntry; product_handle: string | null } {
  const product = pathname.match(/^\/product\/([a-z0-9-]+)/i)
  if (product) return { entry: 'product', product_handle: product[1] }
  if (/^\/(solar|solar-calculator|solar-subsidy|solar-quote)(\/|$)/.test(pathname)) return { entry: 'solar', product_handle: null }
  if (/^\/(aqua|filter-guide|water-test)(\/|$)/.test(pathname)) return { entry: 'aqua', product_handle: null }
  if (/^\/(service-request|warranty-registration)(\/|$)/.test(pathname)) return { entry: 'service', product_handle: null }
  return { entry: 'default', product_handle: null }
}

/** Pages where the proactive nudge never shows. */
const NO_NUDGE = /^\/(checkout|cart|login|register|account)(\/|$)/

export function nudgeAllowed(pathname: string, pages: string[]): boolean {
  if (NO_NUDGE.test(pathname)) return false
  return pages.some((p) => (p.endsWith('*') ? pathname.startsWith(p.slice(0, -1)) : pathname === p))
}

export function nudgeText(pathname: string): string {
  if (pathname.startsWith('/product/')) return 'Questions about this product? I can help.'
  if (/^\/solar/.test(pathname)) return 'Hi! Want to know how much solar can save you?'
  if (/^\/(aqua|filter-guide|water-test)/.test(pathname)) return 'Hard water problems? I can suggest the right fix.'
  return 'Hi! Need help choosing? I’m here.'
}

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const telLink = (number: string) => `tel:${number.startsWith('+') ? number : `+${number}`}`
