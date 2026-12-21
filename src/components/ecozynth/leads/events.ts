/** Open the site survey / water test popup from anywhere (hero, calculator, CTAs). */
export type LeadFormKind = 'survey' | 'water-test'

export type LeadFormRequest = {
  kind: LeadFormKind
  /** From the savings calculator, pre-filled in the survey form. */
  kw?: number
  bill?: number
}

export const OPEN_LEAD_FORM_EVENT = 'ecozynth:open-lead-form'

export const openLeadForm = (request: LeadFormRequest) => {
  window.dispatchEvent(new CustomEvent<LeadFormRequest>(OPEN_LEAD_FORM_EVENT, { detail: request }))
}
