'use client'

import { Heart, Send } from 'lucide-react'

import { SITE_URL } from '@/demo/config'
import { toast } from '@/demo/state/toast'
import { toggleWishlist, useWishlist } from '@/demo/state/wishlist'

import { cn } from './ui/cn'

const buttonClass =
  'inline-flex size-11 items-center justify-center rounded-xl bg-surface/90 text-ink shadow-sm backdrop-blur-sm transition hover:bg-surface hover:text-brand-green-dark'

/** Wishlist and share buttons on the top-right corner of a product card photo. */
export const ProductCardActions = ({ slug, name }: { slug: string; name: string }) => {
  const saved = useWishlist().includes(slug)

  const share = async () => {
    const url = `${SITE_URL}/product/${slug}`
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: name, url })
      } catch {
        // The customer closed the share sheet.
      }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Link copied', name)
    } catch {
      toast.error('Could not copy the link')
    }
  }

  return (
    <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
      <button
        aria-label={saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
        aria-pressed={saved}
        className={buttonClass}
        onClick={() => {
          const now = toggleWishlist(slug)
          toast.success(now ? 'Added to wishlist' : 'Removed from wishlist', name)
        }}
        type="button"
      >
        <Heart aria-hidden className={cn('size-5', saved && 'fill-danger text-danger')} />
      </button>
      <button aria-label={`Share ${name}`} className={buttonClass} onClick={share} type="button">
        <Send aria-hidden className="size-5" />
      </button>
    </div>
  )
}
