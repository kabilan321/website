'use server'

import type { ChatConfig, ChatEntry, ChatReply } from '@/components/ecozynth/chat/types'
import type { Product } from '@/demo/data/types'

import { getShopProduct } from './catalog'
import { type ActionResult, type Tracking, toResult, visitorIp } from './action-utils'
import { getChatConfig, storePost } from './medusa'
import { stripEmojiDeep } from './strip-emoji'

export type { ActionResult, Tracking }

/**
 * Server actions for the chat widget. The browser never talks to Medusa
 * directly: these run on the website's server and call the store API.
 */

const SESSION = /^[a-f0-9]{32}$/

export async function chatStart(input: {
  session_id?: string | null
  entry: ChatEntry
  product_handle?: string | null
  page?: string | null
  tracking?: Tracking
}): Promise<ActionResult<ChatReply>> {
  const body = {
    session_id: input.session_id && SESSION.test(input.session_id) ? input.session_id : null,
    entry: input.entry,
    context: { product_handle: input.product_handle ?? null, page: input.page ?? null },
    tracking: input.tracking ?? null,
  }
  return stripEmojiDeep(
    toResult(await storePost<ChatReply>('/store/ecozynth/chat/start', body, await visitorIp())),
  )
}

export async function chatMessage(input: {
  session_id: string
  value: string | string[]
}): Promise<ActionResult<ChatReply>> {
  if (!SESSION.test(input.session_id))
    return { ok: false, error: 'expired', message: 'Chat expired.' }
  return stripEmojiDeep(
    toResult(await storePost<ChatReply>('/store/ecozynth/chat/message', input, await visitorIp())),
  )
}

export async function chatBack(sessionId: string): Promise<ActionResult<ChatReply>> {
  if (!SESSION.test(sessionId)) return { ok: false, error: 'expired', message: 'Chat expired.' }
  return stripEmojiDeep(
    toResult(
      await storePost<ChatReply>(
        '/store/ecozynth/chat/back',
        { session_id: sessionId },
        await visitorIp(),
      ),
    ),
  )
}

export async function chatRestart(sessionId: string): Promise<ActionResult<ChatReply>> {
  if (!SESSION.test(sessionId)) return { ok: false, error: 'expired', message: 'Chat expired.' }
  return stripEmojiDeep(
    toResult(
      await storePost<ChatReply>(
        '/store/ecozynth/chat/restart',
        { session_id: sessionId },
        await visitorIp(),
      ),
    ),
  )
}

/** A product for "Add to cart" from a chat product card. */
export async function chatCartProduct(handle: string): Promise<Product | null> {
  if (!/^[a-z0-9-]{1,200}$/i.test(handle)) return null
  return (await getShopProduct(handle)) ?? null
}

/** Public chat settings, or null when the backend can't be reached (the site then shows the plain WhatsApp button). */
export async function chatConfig(): Promise<ChatConfig | null> {
  const config = await getChatConfig<ChatConfig>()
  return config ? stripEmojiDeep(config) : null
}
