'use client'

import { MessageSquare } from 'lucide-react'

import { openChat } from '../chat/events'
import { buttonClasses } from '../ui/Button'

/** Opens the website chat so the visitor can ask our water expert. */
export const AskExpertButton = () => (
  <button className={buttonClasses({ variant: 'outline' })} onClick={openChat} type="button">
    <MessageSquare aria-hidden className="size-4" />
    Ask an expert
  </button>
)
