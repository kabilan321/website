'use client'

import { MessageCircle, MoreHorizontal, X } from 'lucide-react'
import Image from 'next/image'
import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react'

import {
  type ActionResult,
  chatBack,
  chatMessage,
  chatRestart,
  chatStart,
} from '@/lib/chat-actions'

import { getTracking } from '../tracking'
import { cn } from '../ui/cn'
import { track } from './analytics'
import { BotBubble, SystemNote, UserBubble } from './Bubbles'
import { ChatInputArea } from './ChatInputArea'
import { entryForPath, telLink, waLink } from './entry'
import { clearChat, loadChat, saveChat } from './storage'
import type { BotMessage, ChatConfig, ChatInput, ChatLine, ChatProgress, ChatReply } from './types'

/** The bot's picture (public/brand). */
export const BOT_AVATAR = '/brand/eco-assistant.svg'

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const typingDelay = (m: BotMessage) =>
  400 + Math.min(500, (m.type === 'text' ? m.text.length : 60) * 6)

const NONE: ChatInput = { type: 'none' }

/** The chat window. Loaded only when the visitor opens the chat. */
export default function ChatPanel({
  config,
  pathname,
  onClose,
}: {
  config: ChatConfig
  pathname: string
  onClose: () => void
}) {
  const [lines, setLines] = useState<ChatLine[]>([])
  const [input, setInput] = useState<ChatInput>(NONE)
  const [progress, setProgress] = useState<ChatProgress>(null)
  const [done, setDone] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [reference, setReference] = useState<string | null>(null)
  const [busy, setBusy] = useState(true)
  const [typing, setTyping] = useState(false)
  const [inputError, setInputError] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const atBottom = useRef(true)
  const alive = useRef(true)
  const referenceRef = useRef<string | null>(null)
  const started = useRef(false)

  const append = useCallback((line: ChatLine) => setLines((l) => [...l, line]), [])

  /** Shows bot messages one by one with a short "typing…" pause. */
  const reveal = useCallback(
    async (messages: BotMessage[]) => {
      const instant = reducedMotion()
      for (const message of messages) {
        if (!instant) {
          setTyping(true)
          await sleep(typingDelay(message))
          if (!alive.current) return
          setTyping(false)
        }
        append({ id: newId(), from: 'bot', message })
      }
    },
    [append],
  )

  const fallback = useCallback(
    (text: string) => {
      append({ id: newId(), from: 'system', text, tone: 'error' })
      append({
        id: newId(),
        from: 'bot',
        message: {
          type: 'handoff',
          open: true,
          text: 'You can still reach us directly:',
          whatsapp_url: waLink(
            config.whatsapp_number,
            'Hi Ecozynth! I need help (from your website chat).',
          ),
          call_url: telLink(config.call_number),
        },
      })
    },
    [append, config.call_number, config.whatsapp_number],
  )

  /** Applies a bot reply. */
  const apply = useCallback(
    async (reply: ChatReply) => {
      setSessionId(reply.session_id)
      if (reply.error) {
        setInputError(reply.error)
        if (reply.messages.length) await reveal(reply.messages)
        setInput(reply.input)
        return
      }
      setInputError(null)
      setInput(NONE)
      await reveal(reply.messages)
      if (!alive.current) return
      setInput(reply.input)
      setProgress(reply.progress)
      setDone(reply.done)
      if (reply.lead_reference && reply.lead_reference !== referenceRef.current) {
        if (!referenceRef.current) track('chat_lead_captured', { reference: reply.lead_reference })
        referenceRef.current = reply.lead_reference
        setReference(reply.lead_reference)
      }
      if (reply.messages.some((m) => m.type === 'success'))
        track('chat_completed', { reference: reply.lead_reference })
    },
    [reveal],
  )

  /** Starts a brand-new chat for this page. */
  const startFresh = useCallback(async () => {
    clearChat()
    setLines([])
    referenceRef.current = null
    setReference(null)
    const { entry, product_handle } = entryForPath(pathname)
    const res = await chatStart({ entry, product_handle, page: pathname, tracking: getTracking() })
    if (!alive.current) return
    if (res.ok) await apply(res.data)
    else fallback(res.message)
    setBusy(false)
  }, [apply, fallback, pathname])

  // Open: resume the saved chat, or start a new one.
  useEffect(() => {
    alive.current = true
    // React dev mode runs effects twice: start the chat only once.
    if (started.current)
      return () => {
        alive.current = false
      }
    started.current = true
    const saved = loadChat()
    void (async () => {
      if (!saved) return startFresh()
      setLines(saved.lines)
      setInput(saved.input)
      setProgress(saved.progress)
      setDone(saved.done)
      setSessionId(saved.session_id)
      referenceRef.current = saved.reference
      setReference(saved.reference)
      const res = await chatStart({
        session_id: saved.session_id,
        entry: 'default',
        page: pathname,
        tracking: getTracking(),
      })
      if (!alive.current) return
      if (res.ok && res.data.resumed) {
        setInput(res.data.input)
        setProgress(res.data.progress)
        setDone(res.data.done)
        setBusy(false)
      } else if (res.ok) {
        append({
          id: newId(),
          from: 'system',
          text: 'Your earlier chat had expired, so we started a new one.',
          tone: 'info',
        })
        await apply(res.data)
        setBusy(false)
      } else {
        setBusy(false)
        fallback(res.message)
      }
    })()
    return () => {
      alive.current = false
    }
    // Run once per open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the chat for 24 hours.
  useEffect(() => {
    if (sessionId && lines.length)
      saveChat({ session_id: sessionId, lines, input, progress, done, reference })
  }, [sessionId, lines, input, progress, done, reference])

  // Follow new messages unless the visitor scrolled up to read.
  useEffect(() => {
    const el = listRef.current
    if (el && atBottom.current)
      el.scrollTo({ top: el.scrollHeight, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }, [lines, typing, input])

  // Focus the window when it opens; lock page scroll on phones.
  useEffect(() => {
    panelRef.current?.focus()
    const phone = window.matchMedia('(max-width: 639px)').matches
    const before = document.body.style.overflow
    if (phone) document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = before
    }
  }, [])

  const run = async (call: () => Promise<ActionResult<ChatReply>>) => {
    setBusy(true)
    setMenuOpen(false)
    const res = await call()
    if (!alive.current) return
    if (res.ok) await apply(res.data)
    else if (res.error === 'expired') {
      append({
        id: newId(),
        from: 'system',
        text: 'This chat had expired, so we started a new one.',
        tone: 'info',
      })
      await startFresh()
    } else if (res.error === 'validation') setInputError(res.message)
    else if (res.error === 'rate_limited')
      append({ id: newId(), from: 'system', text: res.message, tone: 'error' })
    else fallback(res.message)
    setBusy(false)
  }

  const send = (value: string | string[], label: string) => {
    if (busy || !sessionId) return
    if (
      typeof value === 'string' &&
      config.quick_replies.some((q) => q.id === value && !value.startsWith('__'))
    )
      track('chat_flow_start', { flow: value })
    append({ id: newId(), from: 'user', text: label })
    atBottom.current = true
    void run(() => chatMessage({ session_id: sessionId, value }))
  }

  const back = () => sessionId && void run(() => chatBack(sessionId))
  const restart = () => {
    if (!sessionId) return
    setLines([])
    referenceRef.current = null
    setReference(null)
    clearChat()
    void run(() => chatRestart(sessionId))
  }

  // Keyboard: Esc closes, Tab stays inside the window.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      if (menuOpen) setMenuOpen(false)
      else onClose()
      return
    }
    if (e.key !== 'Tab' || !panelRef.current) return
    const items = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    )
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (
      e.shiftKey &&
      (document.activeElement === first || document.activeElement === panelRef.current)
    ) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const canBook = input.type === 'options' && input.options.some((o) => o.id === 'yes') && !busy

  return (
    <div
      aria-labelledby="eco-chat-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col bg-surface-alt pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] focus:outline-none sm:inset-auto sm:right-4 sm:bottom-24 sm:h-[600px] sm:max-h-[calc(100dvh-7rem)] sm:w-[380px] sm:overflow-hidden sm:rounded-[var(--radius-card)] sm:border sm:border-line sm:pt-0 sm:pb-0 sm:shadow-xl"
      id="eco-chat-panel"
      onKeyDown={onKeyDown}
      ref={panelRef}
      role="dialog"
      tabIndex={-1}
    >
      {/* Header */}
      <div className="flex items-center gap-3 bg-ink px-4 py-3 text-surface">
        <span className="relative shrink-0">
          <Image
            alt=""
            className="size-11 rounded-full"
            height={44}
            src={BOT_AVATAR}
            unoptimized
            width={44}
          />
          <span
            aria-hidden
            className={cn(
              'absolute right-0 bottom-0 size-3 rounded-full border-2 border-ink',
              config.is_open_now ? 'bg-brand-green' : 'bg-muted',
            )}
          />
        </span>
        <div className="min-w-0 flex-1">
          <h2
            className="truncate font-heading text-base leading-tight font-semibold text-surface"
            id="eco-chat-title"
          >
            {config.bot_name}
          </h2>
          <p className="truncate text-xs text-surface/70">
            {config.is_open_now ? 'Online now' : 'Replies soon'}
          </p>
        </div>
        <a
          aria-label="Chat with us on WhatsApp"
          className="inline-flex size-9 items-center justify-center rounded-full bg-surface/10 text-surface hover:bg-surface/20"
          href={waLink(
            config.whatsapp_number,
            reference ? `Hi Ecozynth! My reference is ${reference}.` : 'Hi Ecozynth!',
          )}
          onClick={() => track('whatsapp_click', { from: 'chat_header' })}
          rel="noopener noreferrer"
          target="_blank"
          title="WhatsApp"
        >
          <MessageCircle aria-hidden className="size-[18px]" />
        </a>
        <div className="relative">
          <button
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="Chat options"
            className="inline-flex size-9 items-center justify-center rounded-full text-surface/75 hover:bg-surface/10 hover:text-surface"
            onClick={() => setMenuOpen((o) => !o)}
            title="Options"
            type="button"
          >
            <MoreHorizontal aria-hidden className="size-5" />
          </button>
          {menuOpen ? (
            <div
              className="absolute top-11 right-0 z-10 w-48 overflow-hidden rounded-[var(--radius-ui)] border border-line bg-surface py-1 text-sm text-ink shadow-lg"
              role="menu"
            >
              <button
                className="flex min-h-11 w-full items-center px-4 text-left hover:bg-surface-hover disabled:opacity-50"
                disabled={busy}
                onClick={back}
                role="menuitem"
                type="button"
              >
                Back
              </button>
              <button
                className="flex min-h-11 w-full items-center px-4 text-left hover:bg-surface-hover disabled:opacity-50"
                disabled={busy}
                onClick={restart}
                role="menuitem"
                type="button"
              >
                Start over
              </button>
              <button
                className="flex min-h-11 w-full items-center px-4 text-left hover:bg-surface-hover disabled:opacity-50"
                disabled={busy}
                onClick={() => send('__human', 'Talk to a person')}
                role="menuitem"
                type="button"
              >
                Talk to a person
              </button>
            </div>
          ) : null}
        </div>
        <button
          aria-label="Close chat"
          className="inline-flex size-9 items-center justify-center rounded-full text-surface/75 hover:bg-surface/10 hover:text-surface"
          onClick={onClose}
          title="Close"
          type="button"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>

      {/* Progress */}
      {progress && !done ? (
        <div className="border-b border-line bg-surface px-4 py-2">
          <div className="flex justify-between text-xs text-muted">
            <span>
              Step {progress.step} of {progress.total}
            </span>
          </div>
          <div aria-hidden className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-alt">
            <div
              className="h-full rounded-full bg-ink transition-[width] motion-reduce:transition-none"
              style={{ width: `${Math.min(100, (progress.step / progress.total) * 100)}%` }}
            />
          </div>
        </div>
      ) : null}

      {/* Messages */}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 py-4"
        onScroll={(e) => {
          const el = e.currentTarget
          atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
        }}
        ref={listRef}
        role="log"
      >
        {lines.map((line) =>
          line.from === 'user' ? (
            <UserBubble key={line.id} text={line.text} />
          ) : line.from === 'system' ? (
            <SystemNote key={line.id} text={line.text} tone={line.tone} />
          ) : (
            <BotBubble
              key={line.id}
              message={line.message}
              onBook={canBook ? () => send('yes', 'Yes, book it') : null}
              onClose={onClose}
            />
          ),
        )}
        {typing ? (
          <div
            aria-label={`${config.bot_name} is typing`}
            className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-surface px-3 py-3 shadow-sm ring-1 ring-line"
            role="status"
          >
            {[0, 1, 2].map((i) => (
              <span
                className="size-1.5 animate-bounce rounded-full bg-muted motion-reduce:animate-none"
                key={i}
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* Answer area */}
      <div className="border-t border-line bg-surface px-3 py-3">
        {inputError ? (
          <p className="mb-2 px-1 text-xs text-danger" role="alert">
            {inputError}
          </p>
        ) : null}
        {busy && input.type === 'none' && !done ? (
          <p className="py-2 text-center text-xs text-muted">…</p>
        ) : (
          <ChatInputArea
            disabled={busy || typing}
            input={input}
            key={`${lines.length}-${input.type}`}
            onRestart={restart}
            onSend={send}
          />
        )}
      </div>
    </div>
  )
}
