import { estimateSubsidy, type SolarValues } from '@/demo/config'
import { isSolarKit } from '@/demo/data/products'
import type { Product } from '@/demo/data/types'

const KW_IN_NAME = /(\d+(?:\.\d+)?)\s*kw\b/i
const SYSTEM_WORDS = /kit|system|plant|power pack|on[\s-]?grid|off[\s-]?grid|hybrid/i
const BUSINESS_WORDS = /commercial|business|industrial|factory/i

const text = (product: Product) => `${product.name} ${product.categoryName ?? product.category}`

/**
 * Complete solar systems (kits, power packs, plants) are sold after a site survey,
 * not added to the cart. Accessories, panels and inverters stay normal shop items.
 */
export const needsSiteSurvey = (product: Product): boolean =>
  isSolarKit(product) ||
  (product.division === 'solar' &&
    KW_IN_NAME.test(product.name) &&
    SYSTEM_WORDS.test(text(product)))

/** System size from the product name ("3 kW On-Grid…" -> 3), or null. */
export const kitKw = (product: Product): number | null => {
  const match = KW_IN_NAME.exec(product.name)
  return match ? Number(match[1]) : null
}

/**
 * Price after the PM Surya Ghar subsidy for home, grid-connected kits.
 * Null for business, off-grid, or when the size or price is unknown.
 */
export const afterSubsidy = (
  product: Product,
  values?: SolarValues,
): { subsidy: number; net: number } | null => {
  if (!needsSiteSurvey(product) || product.priceOnRequest) return null
  if (BUSINESS_WORDS.test(text(product)) || /off[\s-]?grid/i.test(text(product))) return null
  const kw = kitKw(product)
  if (!kw) return null
  const subsidy = estimateSubsidy(kw, 'home', values)
  if (subsidy <= 0) return null
  return { subsidy, net: product.price - subsidy }
}
