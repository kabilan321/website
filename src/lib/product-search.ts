import { getCategory } from '@/demo/data/categories'
import type { Product } from '@/demo/data/types'

import { getShopData } from './catalog'

/** "5 KW" → "5kw", lower case, single spaces, so "5kw kit" finds "5 kW Hybrid Solar Kit". */
const normalise = (text: string) =>
  text
    .toLowerCase()
    .replace(/(\d)\s*(kw|wp|w|l|lph)\b/g, '$1$2')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

/** A word matches as typed, or without a plural "s" ("filters" finds "filter"). */
const has = (haystack: string, word: string) =>
  haystack.includes(word) ||
  (word.length > 3 && word.endsWith('s') && haystack.includes(word.slice(0, -1)))

export const categoryNameOf = (product: Product) =>
  product.categoryName ?? getCategory(product.category)?.name ?? ''

/** Every product the shop shows (admin products, or the preview products while there are none). */
export async function allShopProducts(): Promise<Product[]> {
  const [aqua, solar] = await Promise.all([getShopData('aqua'), getShopData('solar')])
  return [...aqua.products, ...solar.products]
}

/**
 * Products matching every word of the query, in name, category, division or description.
 * Name matches rank first, then category, then description.
 */
export async function searchCatalog(query: string): Promise<Product[]> {
  const words = normalise(query.slice(0, 100)).split(' ').filter(Boolean)
  if (!words.length) return []
  const scored: { product: Product; score: number }[] = []
  for (const product of await allShopProducts()) {
    const name = normalise(product.name)
    const category = normalise(`${categoryNameOf(product)} ${product.division}`)
    const text = normalise(`${product.shortDescription} ${product.description.join(' ')}`)
    let score = 0
    let all = true
    for (const word of words) {
      if (has(name, word)) score += 3
      else if (has(category, word)) score += 2
      else if (has(text, word)) score += 1
      else {
        all = false
        break
      }
    }
    if (all) scored.push({ product, score })
  }
  return scored
    .sort((a, b) => b.score - a.score || a.product.featuredRank - b.product.featuredRank)
    .map((s) => s.product)
}
