'use server'

import type { Division } from '@/demo/data/types'

import { categoryNameOf, searchCatalog } from './product-search'

export type ProductSuggestion = {
  slug: string
  name: string
  category: string
  division: Division
  price: number
  priceOnRequest: boolean
  image: string | null
}

/** Up to 5 products for the search box while the visitor types, plus how many match in total. */
export async function suggestProducts(
  query: string,
): Promise<{ results: ProductSuggestion[]; total: number }> {
  if (typeof query !== 'string' || !query.trim()) return { results: [], total: 0 }
  const matches = await searchCatalog(query)
  return {
    total: matches.length,
    results: matches.slice(0, 5).map((p) => ({
      slug: p.slug,
      name: p.name,
      category: categoryNameOf(p),
      division: p.division,
      price: p.price,
      priceOnRequest: Boolean(p.priceOnRequest),
      image: p.images?.[0] ?? null,
    })),
  }
}
