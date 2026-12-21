import Image from 'next/image'

import type { Division, IconName } from '@/demo/data/types'

import { Placeholder } from './Placeholder'
import { cn } from './ui/cn'

/**
 * Square product photo (Medusa / R2) with the demo placeholder as fallback
 * when the product has no image.
 */
export const ProductImage = ({
  src,
  alt,
  division,
  icon,
  sizes,
  priority,
  placeholderLabel,
  className,
}: {
  src?: string
  alt: string
  division: Division
  icon?: IconName
  /** next/image sizes hint for the rendered width. */
  sizes: string
  priority?: boolean
  placeholderLabel?: string
  className?: string
}) =>
  src ? (
    <div
      className={cn(
        'relative aspect-square w-full overflow-hidden rounded-[var(--radius-ui)] bg-surface',
        className,
      )}
    >
      <Image
        alt={alt}
        className="object-contain"
        fill
        priority={priority}
        quality={priority ? 90 : 75}
        sizes={sizes}
        src={src}
      />
    </div>
  ) : (
    <Placeholder className={className} icon={icon} label={placeholderLabel} tone={division} />
  )
