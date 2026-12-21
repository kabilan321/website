import type { SiteImage } from '@/demo/data/images'

import { cn } from './ui/cn'

type ResponsiveImageProps = {
  image: SiteImage
  /** The `sizes` attribute: how wide the image is shown at each breakpoint. */
  sizes: string
  /** Hero images load straight away; everything else is lazy-loaded. */
  priority?: boolean
  className?: string
}

/**
 * Pre-optimised photo with a WebP source and a JPG fallback in several widths.
 * The files are already resized (public/images/site), so this uses a plain
 * <picture> instead of next/image to serve them as they are.
 */
export const ResponsiveImage = ({
  image,
  sizes,
  priority = false,
  className,
}: ResponsiveImageProps) => {
  const srcSet = (ext: 'webp' | 'jpg') =>
    image.widths.map((w) => `${image.base}-${w}.${ext} ${w}w`).join(', ')
  const smallest = image.widths[image.widths.length - 1]
  return (
    <picture>
      <source sizes={sizes} srcSet={srcSet('webp')} type="image/webp" />
      <img
        alt={image.alt}
        className={cn('h-full w-full object-cover', className)}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        sizes={sizes}
        src={`${image.base}-${smallest}.jpg`}
        srcSet={srcSet('jpg')}
        width={image.width}
      />
    </picture>
  )
}
