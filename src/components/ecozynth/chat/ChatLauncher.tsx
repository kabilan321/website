'use client'

import { MessageCircle, MessagesSquare, X } from 'lucide-react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { CONTACT } from '@/demo/config'
import { chatConfig } from '@/lib/chat-actions'

import { captureFirstTouch } from '../tracking'
import { cn } from '../ui/cn'
import { track } from './analytics'
import { nudgeAllowed, nudgeText, waLink } from './entry'
import type { ChatConfig } from './types'

// The chat window's code loads only when someone opens it.
const ChatPanel = dynamic(() => import('./ChatPanel'), { ssr: false })

const NUDGE_SEEN = 'ecozynth-chat-nudge-seen' // sessionStorage: once per visit
const NUDGE_CLOSED = 'ecozynth-chat-nudge-closed' // localStorage: closed by the visitor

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

  // Proactive nudge: once per visit, never after the visitor closed it.
  useEffect(() => {
    if (!config?.enabled || !config.proactive.enabled || open) return
    if (!nudgeAllowed(pathname, config.proactive.pages)) return
    if (storageGet('session', NUDGE_SEEN) || storageGet('local', NUDGE_CLOSED)) return
    const timer = window.setTimeout(() => {
      storageSet('session', NUDGE_SEEN)
      setNudgePath(pathname)
    }, config.proactive.delay_seconds * 1000)
    return () => window.clearTimeout(timer)
  }, [config, pathname, open])

  // Give focus back to the button when the window closes.
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus()
    wasOpen.current = open
  }, [open])

  const position = raised ? 'bottom-24 lg:bottom-6' : 'bottom-4 sm:bottom-6'

  if (config === null || config?.enabled === false) {
    const number = config?.whatsapp_number
    return (
      <a
        aria-label="Chat with us on WhatsApp"
        className={cn('fixed right-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-success text-surface shadow-md hover:opacity-90', position)}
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
      {nudge && !open ? (
        <div className={cn('fixed right-4 z-30 flex max-w-[260px] items-start gap-2 rounded-[var(--radius-card)] border border-line bg-surface p-3 shadow-lg', raised ? 'bottom-44 lg:bottom-24' : 'bottom-22 sm:bottom-24')} role="status">
          <button className="text-left text-sm text-ink" onClick={openChat} type="button">
            {nudgeText(pathname)}
          </button>
          <button
            aria-label="Close message"
            className="-m-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface-hover"
            onClick={() => {
              storageSet('local', NUDGE_CLOSED)
              setNudgePath(null)
            }}
            type="button"
          >
            <X aria-hidden className="size-4" />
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
        {open ? <X aria-hidden className="size-7" /> : <MessagesSquare aria-hidden className="size-7" />}
      </button>

      {open && config ? <ChatPanel config={config} onClose={() => setOpen(false)} pathname={pathname} /> : null}
    </>
  )
}
