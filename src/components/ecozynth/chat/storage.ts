import type { ChatInput, ChatLine, ChatProgress } from './types'

/** The open chat is kept in localStorage for 24 hours so a refresh or a new page continues it. */
export type SavedChat = {
  session_id: string
  lines: ChatLine[]
  input: ChatInput
  progress: ChatProgress
  done: boolean
  reference: string | null
  saved_at: number
}

const KEY = 'ecozynth-chat'
const MAX_AGE_MS = 24 * 60 * 60 * 1000
const MAX_LINES = 120

export function loadChat(): SavedChat | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const saved = JSON.parse(raw) as SavedChat
    if (
      !saved.session_id ||
      !Array.isArray(saved.lines) ||
      Date.now() - saved.saved_at > MAX_AGE_MS
    ) {
      window.localStorage.removeItem(KEY)
      return null
    }
    return saved
  } catch {
    return null
  }
}

export function saveChat(chat: Omit<SavedChat, 'saved_at'>): void {
  try {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({ ...chat, lines: chat.lines.slice(-MAX_LINES), saved_at: Date.now() }),
    )
  } catch {
    // Storage full or blocked: the chat still works, it just won't resume.
  }
}

export function clearChat(): void {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
