import { headers } from 'next/headers'

import type { storePost } from './medusa'

/** Shared by the server actions in chat-actions.ts and leads.ts (server only). */

export type ActionError = 'validation' | 'rate_limited' | 'unavailable' | 'expired' | 'disabled'
export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: ActionError; message: string; field?: string }

export type Tracking = Partial<
  Record<'source_page' | 'landing_page' | 'referrer' | 'utm_source' | 'utm_medium' | 'utm_campaign' | 'utm_term' | 'utm_content', string | null>
>

/** The visitor's IP, as seen by Vercel / the dev server. */
export async function visitorIp(): Promise<string | null> {
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || null
}

const UNAVAILABLE = 'Sorry, we can’t reach our system right now. Please WhatsApp or call us.'

export function toResult<T>(res: Awaited<ReturnType<typeof storePost<T>>>): ActionResult<T> {
  if (res.ok) return { ok: true, data: res.data }
  if (res.status === 429) return { ok: false, error: 'rate_limited', message: res.message }
  if (res.status === 400) return { ok: false, error: 'validation', message: res.message, field: res.field }
  if (res.status === 404 && res.code === 'chat_expired') return { ok: false, error: 'expired', message: res.message }
  if (res.status === 404 && res.code === 'chat_disabled') return { ok: false, error: 'disabled', message: res.message }
  return { ok: false, error: 'unavailable', message: UNAVAILABLE }
}

