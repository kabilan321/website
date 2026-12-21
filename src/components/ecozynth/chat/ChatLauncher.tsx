'use client'

import { MessageCircle, X } from 'lucide-react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { CONTACT } from '@/demo/config'
import { chatConfig } from '@/lib/chat-actions'

import { captureFirstTouch } from '../tracking'
import { cn } from '../ui/cn'
import { track } from './analytics'
import { nudgeAllowed, nudgeText, waLink } from './entry'
import { OPEN_CHAT_EVENT } from './events'
import { playPop, unlockSound } from './sound'
import type { ChatConfig } from './types'

// The chat window's code loads only when someone opens it.
const ChatPanel = dynamic(() => import('./ChatPanel'), { ssr: false })

const NUDGE_SEEN = 'ecozynth-chat-nudge-seen' // sessionStorage: once per visit
const NUDGE_CLOSED = 'ecozynth-chat-nudge-closed' // sessionStorage: closed by the visitor this visit
/** The welcome bubble shows a few seconds after arrival (or sooner if the admin setting is shorter). */
const NUDGE_MAX_DELAY_S = 4

const storageGet = (store: 'local' | 'session', key: string) => {
  try {
    return (store === 'local' ? window.localStorage : window.sessionStorage).getItem(key)
  } catch {
    return null
  }
}
const storageSet = (store: 'local' | 'session', key: string) => {
  try {
    ;(store === 'local' ? window.localStorage : window.sessionStorage).setItem(key, '1')
  } catch {
    // ignore
  }
}

/** Floating chat button (replaces the WhatsApp button). Falls back to WhatsApp when the chat is off or unreachable. */
export const ChatLauncher = () => {
  const pathname = usePathname()
  const raised = pathname.startsWith('/product/')
  const [config, setConfig] = useState<ChatConfig | null | undefined>(undefined)
  const [open, setOpen] = useState(false)
  /** The page the nudge was shown on (it only shows on that page). */
  const [nudgePath, setNudgePath] = useState<string | null>(null)
  const nudge = nudgePath === pathname
  const buttonRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    captureFirstTouch()
  }, [pathname])

  useEffect(() => {
    let live = true
    chatConfig()
      .then((c) => live && setConfig(c))
      .catch(() => live && setConfig(null))
    return () => {
      live = false
    }
  }, [])

  // Browsers allow sound only after a click, tap or key press: get ready on the first one.
  useEffect(() => {
    const unlock = () => unlockSound()
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  // Welcome bubble: once per visit, a few seconds after arrival, with a soft sound.
  useEffect(() => {
    if (!config?.enabled || !config.proactive.enabled || open) return
    if (!nudgeAllowed(pathname, config.proactive.pages)) return
    if (storageGet('session', NUDGE_SEEN) || storageGet('session', NUDGE_CLOSED)) return
    const delay = Math.min(config.proactive.delay_seconds, NUDGE_MAX_DELAY_S)
    const timer = window.setTimeout(() => {
      storageSet('session', NUDGE_SEEN)
      setNudgePath(pathname)
      playPop()
      track('chat_nudge_shown', { page: pathname })
    }, delay * 1000)
    return () => window.clearTimeout(timer)
  }, [config, pathname, open])

  // Give focus back to the button when the window closes.
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus()
    wasOpen.current = open
  }, [open])

  // "Talk to an expert" buttons elsewhere on the page (e.g. the home hero) open the chat,
  // or WhatsApp when the chat is off.
  useEffect(() => {
    const onOpen = () => {
      if (config?.enabled) {
        setNudgePath(null)
        setOpen(true)
        track('chat_open', { page: pathname, from: 'button' })
      } else
        window.open(
          config?.whatsapp_number ? waLink(config.whatsapp_number) : CONTACT.whatsappHref,
          '_blank',
          'noopener',
        )
    }
    window.addEventListener(OPEN_CHAT_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen)
  }, [config, pathname])

  const position = raised ? 'bottom-24 lg:bottom-6' : 'bottom-4 sm:bottom-6'

  if (config === null || config?.enabled === false) {
    const number = config?.whatsapp_number
    return (
      <a
        aria-label="Chat with us on WhatsApp"
        className={cn(
          'fixed right-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-success text-surface shadow-md hover:opacity-90',
          position,
        )}
        href={number ? waLink(number) : CONTACT.whatsappHref}
        onClick={() => track('whatsapp_click', { from: 'floating_button' })}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden className="size-7" />
      </a>
    )
  }

  const openChat = () => {
    if (!config) return
    setNudgePath(null)
    setOpen(true)
    track('chat_open', { page: pathname })
  }

  return (
    <>
      {nudge && !open && config ? (
        <div
          className={cn(
            'eco-nudge-in fixed right-4 z-30 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-4 shadow-xl',
            raised ? 'bottom-44 lg:bottom-24' : 'bottom-22 sm:bottom-24',
          )}
          role="status"
        >
          <button
            aria-label="Close message"
            className="absolute top-2 right-2 inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-surface-hover"
            onClick={() => {
              storageSet('session', NUDGE_CLOSED)
              setNudgePath(null)
            }}
            type="button"
          >
            <X aria-hidden className="size-4" />
          </button>
          <div className="flex items-start gap-3 pr-6">
            <span className="relative shrink-0">
              <Image
                alt=""
                className="size-11 rounded-full"
                height={44}
                src="/brand/eco-assistant.svg"
                unoptimized
                width={44}
              />
              <span
                aria-hidden
                className={cn(
                  'absolute right-0 bottom-0 size-3 rounded-full border-2 border-surface',
                  config.is_open_now ? 'bg-brand-green' : 'bg-muted',
                )}
              />
            </span>
            <p className="text-sm text-ink">
              <span className="block font-semibold">
                {nudgeText(pathname, config.bot_name).title}
              </span>
              <span className="mt-0.5 block text-muted">
                {nudgeText(pathname, config.bot_name).text}
              </span>
            </p>
          </div>
          <button
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-green-dark px-4 text-sm font-semibold text-surface hover:bg-brand-green"
            onClick={openChat}
            type="button"
          >
            <MessageCircle aria-hidden className="size-4" />
            Let’s chat
          </button>
        </div>
      ) : null}

      <button
        aria-controls={open ? 'eco-chat-panel' : undefined}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Chat with us'}
        className={cn(
          'fixed right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand-green-dark text-surface shadow-md hover:bg-brand-green disabled:opacity-70',
          position,
          open && 'hidden sm:inline-flex',
        )}
        disabled={config === undefined}
        onClick={() => (open ? setOpen(false) : openChat())}
        ref={buttonRef}
        type="button"
      >
        {open ? (
          <X aria-hidden className="size-7" />
        ) : (
          <Image
            alt=""
            className="size-14 rounded-full"
            height={56}
            priority={false}
            src="/brand/eco-assistant.svg"
            unoptimized
            width={56}
          />
        )}
      </button>

      {open && config ? (
        <ChatPanel config={config} onClose={() => setOpen(false)} pathname={pathname} />
      ) : null}
    </>
  )
}
