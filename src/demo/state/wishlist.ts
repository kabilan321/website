'use client'

import { createPersistentStore } from './store'

/** Demo wishlist: product slugs saved in this browser (not in the admin yet). */
const wishlistStore = createPersistentStore<string[]>(
  'ecozynth-demo-wishlist',
  'local',
  [],
  (raw) =>
    Array.isArray(raw) ? raw.filter((slug): slug is string => typeof slug === 'string') : null,
)

export const useWishlist = () => wishlistStore.use()

/** Adds or removes a product. Returns true when it is now on the wishlist. */
export const toggleWishlist = (slug: string): boolean => {
  const saved = !wishlistStore.get().includes(slug)
  wishlistStore.set((list) => (saved ? [...list, slug] : list.filter((s) => s !== slug)))
  return saved
}
