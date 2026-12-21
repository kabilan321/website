/** Pushes chat events to window.dataLayer when an analytics tag has set it up. No library is loaded. */
export type ChatEvent =
  | 'chat_open'
  | 'chat_nudge_shown'
  | 'chat_flow_start'
  | 'chat_lead_captured'
  | 'chat_completed'
  | 'whatsapp_click'
  | 'form_lead_submitted'

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] }

export function track(event: ChatEvent, params: Record<string, string | number | null> = {}): void {
  if (typeof window === 'undefined') return
  const w = window as DataLayerWindow
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...params })
}
