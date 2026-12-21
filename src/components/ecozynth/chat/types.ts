/**
 * Chat API types. They mirror the backend (admin/src/lib/chat/types.ts).
 */

export type ChatOption = { id: string; label: string; keywords?: string[] }

export type ChatInput =
  | {
      type: 'options'
      options: ChatOption[]
      multi?: boolean
      allow_text?: boolean
      placeholder?: string
    }
  | {
      type: 'text'
      placeholder?: string
      min_length?: number
      max_length?: number
      skip_label?: string
    }
  | { type: 'phone' }
  | { type: 'email'; optional?: boolean }
  | { type: 'pincode' }
  | { type: 'number'; min: number; max: number; prefix?: string; placeholder?: string }
  | {
      type: 'date'
      min: string
      max: string
      disabled_weekdays: number[]
      suggestions: ChatOption[]
    }
  | { type: 'slot'; options: ChatOption[] }
  | { type: 'consent'; text: string; policy_url: string }
  | { type: 'none' }

export type SolarEstimate = {
  monthly_bill: number
  monthly_units: number
  system_kw: number
  panel_count: number
  roof_area_sqft: number
  system_cost: number
  subsidy: number
  net_cost: number
  monthly_savings: number
  yearly_savings: number
  payback_years: number
  lifetime_savings: number
  lifetime_years: number
}

export type ChatProduct = {
  handle: string
  title: string
  division: 'aqua' | 'solar'
  price: number | null
  thumbnail: string | null
  variant_id: string | null
  url: string
  note: string | null
}

export type BotMessage =
  | { type: 'text'; text: string; links?: { label: string; url: string }[] }
  | { type: 'estimate_card'; estimate: SolarEstimate; note: string }
  | { type: 'product_cards'; products: ChatProduct[] }
  | { type: 'summary'; title: string; rows: { label: string; value: string }[] }
  | { type: 'handoff'; open: boolean; text: string; whatsapp_url: string; call_url: string }
  | {
      type: 'success'
      reference: string
      title: string
      next_steps: string[]
      whatsapp_url: string
    }

export type ChatProgress = { step: number; total: number } | null

export type ChatReply = {
  session_id: string
  messages: BotMessage[]
  input: ChatInput
  progress: ChatProgress
  error?: string
  done: boolean
  lead_reference: string | null
  resumed?: boolean
}

export type ChatEntry = 'default' | 'product' | 'solar' | 'aqua' | 'service'

export type ChatConfig = {
  enabled: boolean
  bot_name: string
  greeting: string
  avatar_url: string | null
  whatsapp_number: string
  call_number: string
  hours_text: string
  is_open_now: boolean
  next_opening: string | null
  proactive: { enabled: boolean; delay_seconds: number; pages: string[] }
  quick_replies: { id: string; label: string }[]
}

/** One line in the chat window. */
export type ChatLine =
  | { id: string; from: 'bot'; message: BotMessage }
  | { id: string; from: 'user'; text: string }
  | { id: string; from: 'system'; text: string; tone: 'error' | 'info' }
