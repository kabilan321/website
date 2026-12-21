import { ESTIMATE_NOTE } from '@/demo/config'

import { cn } from './cn'

/** "Estimate. *Subject to site survey and subsidy eligibility". Use under any worked-out price. */
export const EstimateNote = ({
  className,
  onDark = false,
}: {
  className?: string
  onDark?: boolean
}) => (
  <p className={cn('text-sm', onDark ? 'text-surface/80' : 'text-muted', className)}>
    <span className={cn('font-semibold', onDark ? 'text-surface' : 'text-ink')}>Estimate.</span>{' '}
    {ESTIMATE_NOTE}
  </p>
)
