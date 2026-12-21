'use client'

import { useState } from 'react'

import type { Division, IconName } from '@/demo/data/types'

import { ProductImage } from '../ProductImage'
import { cn } from '../ui/cn'

/**
 * Main photo with a thumbnail strip underneath. The first thumbnail is the main photo,
 * so customers can always go back to it. No strip when there is only one photo.
 */
export const ProductGallery = ({
  images,
  name,
  division,
  icon,
}: {
  images: string[]
  name: string
  division: Division
  icon?: IconName
}) => {
  const [active, setActive] = useState(0)
  const current = images[active] ?? images[0]

  return (
    <div>
      <ProductImage
        alt={active === 0 ? name : `${name}, photo ${active + 1}`}
        className="border border-line"
        division={division}
        icon={icon}
        placeholderLabel="Main product image"
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        src={current}
      />
      {images.length > 1 ? (
        <ul aria-label="Product photos" className="mt-3 grid grid-cols-5 gap-2">
          {images.slice(0, 5).map((src, n) => (
            <li key={src}>
              <button
                aria-current={n === active ? 'true' : undefined}
                aria-label={`Show photo ${n + 1} of ${Math.min(images.length, 5)}`}
                className={cn(
                  'block w-full overflow-hidden rounded-[var(--radius-ui)] ring-offset-2 transition',
                  n === active ? 'ring-2 ring-brand-green-dark' : 'opacity-75 hover:opacity-100',
                )}
                onClick={() => setActive(n)}
                type="button"
              >
                <ProductImage
                  alt=""
                  division={division}
                  icon={icon}
                  sizes="(min-width: 1024px) 10vw, 20vw"
                  src={src}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
