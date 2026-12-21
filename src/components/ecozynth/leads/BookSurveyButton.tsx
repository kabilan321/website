'use client'

import { ClipboardCheck } from 'lucide-react'

import { Button, type ButtonSize, type ButtonVariant } from '../ui/Button'
import { openLeadForm } from './events'

/** Main action for complete solar systems: opens the free site survey popup. */
export const BookSurveyButton = ({
  kw,
  size = 'md',
  variant = 'primary',
  fullWidth,
  className,
  label = 'Book free site survey',
}: {
  /** System size, pre-filled in the survey form. */
  kw?: number
  size?: ButtonSize
  variant?: ButtonVariant
  fullWidth?: boolean
  className?: string
  label?: string
}) => (
  <Button
    className={className}
    fullWidth={fullWidth}
    onClick={() => openLeadForm({ kind: 'survey', kw })}
    size={size}
    type="button"
    variant={variant}
  >
    <ClipboardCheck aria-hidden className="size-4" />
    {label}
  </Button>
)
