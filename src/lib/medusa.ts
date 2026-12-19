/**
 * Medusa backend client (server-side only: the env vars are not NEXT_PUBLIC).
 *
 * Reads the Aqua / Solar catalog from the backend's own routes
 * (admin/src/api/store/ecozynth/*). Every function returns null when Medusa
 * isn't configured, can't be reached or answers with an error, so callers can
 * fall back to the demo data.
 */
import type { Division } from '@/demo/data/types'

export type MedusaCategory = {
  id: string
  handle: string
  name: string
  description: string | null
}

export type MedusaField = {
  key: string
  label: string
  type: 'text' | 'number' | 'textarea' | 'boolean'
  unit: string | null
}

export type MedusaSpec = { key: string; label: string; value: string; unit: string | null }

export type DivisionProduct = {
  id: string
  handle: string
  title: string
  division: Division
  short_description: string | null
  thumbnail: string | null
  images: string[]
  category: { handle: string; name: string } | null
  /** INR, major units (3990 = ₹3,990). null = no price set yet. */
  price: number | null
  /** Pieces available. null = stock not tracked. */
  stock: number | null
  variant_id: string | null
  created_at: string
  specs: MedusaSpec[]
}

export type DivisionCatalog = {
  division: Division
  categories: MedusaCategory[]
  fields: MedusaField[]
  products: DivisionProduct[]
}

const REVALIDATE_SECONDS = 30
const TIMEOUT_MS = 5000

const config = (): { url: string; key: string } | null => {
  const url = process.env.MEDUSA_BACKEND_URL
  const key = process.env.MEDUSA_PUBLISHABLE_KEY
  return url && key ? { url: url.replace(/\/+$/, ''), key } : null
}

let warned = false
const warnOnce = (message: string) => {
  if (warned) return
  warned = true
  console.warn(`[medusa] ${message} Showing demo data instead.`)
}

/** GET a store route. 404 → null without a warning (e.g. unknown product handle). */
async function storeGet<T>(path: string): Promise<T | null> {
  const medusa = config()
  if (!medusa) {
    warnOnce('MEDUSA_BACKEND_URL / MEDUSA_PUBLISHABLE_KEY are not set.')
    return null
  }
  try {
    const res = await fetch(`${medusa.url}${path}`, {
      headers: { 'x-publishable-api-key': medusa.key },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (res.status === 404) return null
    if (!res.ok) {
      warnOnce(`${path} answered HTTP ${res.status}.`)
      return null
    }
    return (await res.json()) as T
  } catch (error) {
    warnOnce(`${path} failed: ${error instanceof Error ? error.message : String(error)}.`)
    return null
  }
}

/** Sub-categories, custom fields and published products of one division. */
export const getDivisionCatalog = (division: Division): Promise<DivisionCatalog | null> =>
  storeGet<DivisionCatalog>(`/store/ecozynth/catalog?division=${division}`)

/** One published product by its handle (the website's /product/[slug]). */
export async function getMedusaProduct(handle: string): Promise<DivisionProduct | null> {
  const data = await storeGet<{ product: DivisionProduct; fields: MedusaField[] }>(
    `/store/ecozynth/products/${encodeURIComponent(handle)}`,
  )
  return data?.product ?? null
}

/* ------------------------------------------------------------------ */
/* POST to the store API (leads, chat). Never cached.                  */
/* ------------------------------------------------------------------ */

export type StorePostResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; message: string; code?: string; field?: string }

const POST_TIMEOUT_MS = 8000

/**
 * POST a store route from the website's server. Forwards the visitor's IP
 * (x-ecozynth-client-ip) together with the shared WEBSITE_SERVER_KEY so the
 * backend can rate-limit per visitor. status 0 = backend not configured or not reachable.
 */
export async function storePost<T>(path: string, body: unknown, clientIp: string | null): Promise<StorePostResult<T>> {
  const medusa = config()
  if (!medusa) return { ok: false, status: 0, message: 'Backend not configured.' }
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'x-publishable-api-key': medusa.key,
  }
  const serverKey = process.env.WEBSITE_SERVER_KEY
  if (serverKey && clientIp) {
    headers['x-ecozynth-server-key'] = serverKey
    headers['x-ecozynth-client-ip'] = clientIp
  }
  try {
    const res = await fetch(`${medusa.url}${path}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(POST_TIMEOUT_MS),
    })
    const json: unknown = await res.json().catch(() => null)
    if (res.ok) return { ok: true, status: res.status, data: json as T }
    const err = (json ?? {}) as { message?: unknown; code?: unknown; field?: unknown }
    return {
      ok: false,
      status: res.status,
      message: typeof err.message === 'string' ? err.message : `HTTP ${res.status}`,
      code: typeof err.code === 'string' ? err.code : undefined,
      field: typeof err.field === 'string' ? err.field : undefined,
    }
  } catch {
    return { ok: false, status: 0, message: 'Backend not reachable.' }
  }
}

/** Public chat settings (null when Medusa is not configured or not reachable). */
export const getChatConfig = <T>(): Promise<T | null> => storeGet<T>('/store/ecozynth/chat/config')

/** Solar calculator values from the admin Chatbot page. */
export const getSolarSettings = <T>(): Promise<{ solar: T } | null> => storeGet<{ solar: T }>('/store/ecozynth/solar-settings')
