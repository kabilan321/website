import type { ChatEntry } from './types'

/** Which conversation a page starts with. */
export function entryForPath(pathname: string): {
  entry: ChatEntry
  product_handle: string | null
} {
  const product = pathname.match(/^\/product\/([a-z0-9-]+)/i)
  if (product) return { entry: 'product', product_handle: product[1] }
  if (/^\/(solar|solar-subsidy|solar-quote|commercial-solar)(\/|$)/.test(pathname))
    return { entry: 'solar', product_handle: null }
  if (/^\/(aqua|filter-guide)(\/|$)/.test(pathname)) return { entry: 'aqua', product_handle: null }
  if (/^\/(service-request|aqua-service|solar-service)(\/|$)/.test(pathname))
    return { entry: 'service', product_handle: null }
  return { entry: 'default', product_handle: null }
}

/** Pages where the proactive nudge never shows. */
const NO_NUDGE = /^\/(checkout|cart|login|register|account)(\/|$)/

export function nudgeAllowed(pathname: string, pages: string[]): boolean {
  if (NO_NUDGE.test(pathname)) return false
  return pages.some((p) => (p.endsWith('*') ? pathname.startsWith(p.slice(0, -1)) : pathname === p))
}

/** The welcome bubble next to the chat button: a short headline and one line about this page. */
export function nudgeText(pathname: string, botName: string): { title: string; text: string } {
  const title = `Hi there! I'm ${botName}.`
  if (pathname.startsWith('/product/'))
    return { title, text: 'Questions about this product? Let’s chat, I reply in seconds.' }
  if (/^\/solar/.test(pathname))
    return { title, text: 'Want to know how much solar can save you? Let’s connect.' }
  if (/^\/(aqua|filter-guide)/.test(pathname))
    return { title, text: 'Hard water problems? Let’s find the right fix together.' }
  return { title, text: 'Solar savings or soft water, I can help. Let’s connect!' }
}

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const telLink = (number: string) => `tel:${number.startsWith('+') ? number : `+${number}`}`
