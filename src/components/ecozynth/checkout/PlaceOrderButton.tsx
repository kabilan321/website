'use client'

import { Lock } from 'lucide-react'

import { Button } from '../ui/Button'

/** Id of the wrapper around the checkout form, so the summary button can submit it. */
export const CHECKOUT_FORM_WRAPPER_ID = 'checkout-form'

/**
 * Full-width "Place order" in the order summary (desktop only; on smaller screens the summary
 * sits above the form, which has its own button). Submits the checkout form (with its checks).
 */
export const PlaceOrderButton = () => (
  <Button
    className="mt-4 max-lg:hidden"
    fullWidth
    onClick={() =>
      document.querySelector<HTMLFormElement>(`#${CHECKOUT_FORM_WRAPPER_ID} form`)?.requestSubmit()
    }
    size="lg"
    type="button"
  >
    <Lock aria-hidden className="size-4" />
    Place order
  </Button>
)
