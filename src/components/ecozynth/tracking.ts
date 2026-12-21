/**
 * First-touch tracking (browser only): on the first page of a visit we keep
 * the landing page, referrer and utm_* values in sessionStorage. They are
 * attached to every lead and chat, with the current page as source_page.
 */

export type Tracking = {
  source_page: string | null
  landing_page: string | null
  referrer: string | null
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
  utm_term: string | null
  utm_content: string | null
}

const KEY = 'ecozynth-first-touch'
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
const cut = (value: string | null, max = 300) => (value ? value.slice(0, max) : null)

type FirstTouch = Omit<Tracking, 'source_page'>

const read = (): FirstTouch | null => {
  try {
    const raw = window.sessionStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as FirstTouch) : null
  } catch {
    return null
  }
}

/** Call on every page view; only the first one of the visit is stored. */
export function captureFirstTouch(): void {
  if (typeof window === 'undefined' || read()) return
  const params = new URLSearchParams(window.location.search)
  const referrer =
    document.referrer && !document.referrer.startsWith(window.location.origin)
      ? document.referrer
      : null
  const touch: FirstTouch = {
    landing_page: cut(window.location.pathname + window.location.search),
    referrer: cut(referrer),
    utm_source: cut(params.get('utm_source'), 120),
    utm_medium: cut(params.get('utm_medium'), 120),
    utm_campaign: cut(params.get('utm_campaign'), 120),
    utm_term: cut(params.get('utm_term'), 120),
    utm_content: cut(params.get('utm_content'), 120),
  }
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(touch))
  } catch {
    // Private mode: tracking is optional.
  }
}

/** First-touch values plus the current page. */
export function getTracking(): Tracking {
  const empty: FirstTouch = {
    landing_page: null,
    referrer: null,
    ...Object.fromEntries(UTM.map((k) => [k, null])),
  } as FirstTouch
  const touch = typeof window === 'undefined' ? null : read()
  return {
    ...empty,
    ...(touch ?? {}),
    source_page: typeof window === 'undefined' ? null : cut(window.location.pathname),
  }
}
