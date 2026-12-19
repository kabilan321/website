'use server'

import { toResult, visitorIp, type ActionResult, type Tracking } from './action-utils'
import { storePost } from './medusa'

export type { ActionResult, Tracking }

export type LeadFormType =
  | 'solar_quote'
  | 'contact'
  | 'water_test'
  | 'dealer'
  | 'bulk'
  | 'warranty'
  | 'service'
  | 'newsletter'

export type LeadDetail = { label: string; value: string | number | boolean | null }

export type LeadSubmission = {
  type: LeadFormType
  division?: 'aqua' | 'solar' | 'both' | null
  name?: string | null
  phone?: string | null
  email?: string | null
  city?: string | null
  state?: string | null
  pincode?: string | null
  address?: string | null
  message?: string | null
  product_handle?: string | null
  monthly_bill?: number | null
  preferred_date?: string | null
  preferred_slot?: string | null
  consent: boolean
  details: Record<string, LeadDetail>
  tracking: Tracking
  company_website?: string
  started_at: number
}

/** Save a website form as a lead in the Medusa admin. Returns the real reference. */
export async function submitLead(input: LeadSubmission): Promise<ActionResult<{ reference: string; message: string }>> {
  const res = await storePost<{ reference: string; message: string }>(
    '/store/ecozynth/leads',
    { ...input, submitted_at: Date.now() },
    await visitorIp(),
  )
  return toResult(res)
}
