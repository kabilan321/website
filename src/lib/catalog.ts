/**
 * Shop data for the Aqua / Solar pages and the product page.
 * Uses Medusa when it is configured and reachable, otherwise the demo data.
 */
import { getCategoriesByDivision, getCategory } from '@/demo/data/categories'
import { SHOW_PREVIEW_PRODUCTS } from '@/demo/config'
import { getPreviewProduct, getPreviewProducts } from '@/demo/data/preview-products'
import { getProduct, getProductsByDivision } from '@/demo/data/products'
import type { Category, Division, Product } from '@/demo/data/types'

import {
  type DivisionProduct,
  type MedusaCategory,
  getDivisionCatalog,
  getMedusaProduct,
} from './medusa'

export type ShopData = {
  products: Product[]
  categories: Category[]
  source: 'medusa' | 'demo' | 'preview'
}

/** Stock is not tracked in Medusa → always available. */
const UNTRACKED_STOCK = 999

export const toCategory = (category: MedusaCategory, division: Division): Category => ({
  slug: category.handle,
  name: category.name,
  division,
  // Reuse the demo icon when the handle matches one of the planned categories
  icon: getCategory(category.handle)?.icon ?? (division === 'aqua' ? 'droplet' : 'sun'),
  description: category.description ?? '',
})

export const toProduct = (product: DivisionProduct, featuredRank: number): Product => {
  const images = product.images.length
    ? product.images
    : product.thumbnail
      ? [product.thumbnail]
      : []
  const base = {
    id: product.id,
    slug: product.handle,
    name: product.title,
    category: product.category?.handle ?? '',
    categoryName: product.category?.name,
    price: product.price ?? 0,
    mrp: product.price ?? 0,
    priceOnRequest: product.price === null,
    rating: 0,
    reviewCount: 0,
    stock: product.stock ?? UNTRACKED_STOCK,
    shortDescription: product.short_description ?? '',
    description: product.short_description ? [product.short_description] : [],
    featuredRank,
    addedOn: product.created_at,
    faqs: [],
    reviews: [],
    images,
    customSpecs: product.specs.map((spec) => ({
      label: spec.label,
      value: spec.unit ? `${spec.value} ${spec.unit}` : spec.value,
    })),
    source: 'medusa' as const,
  }
  return product.division === 'aqua'
    ? {
        ...base,
        division: 'aqua',
        specs: { stages: '', filterLife: '', connectionSize: '', warranty: '' },
      }
    : {
        ...base,
        division: 'solar',
        capacityKw: 0,
        panelCount: 0,
        panelWp: 0,
        phase: 1,
        pricePerWp: 0,
        warrantyYears: 0,
        inverterBrand: '',
        includesInstallation: false,
        requiresSurvey: false,
        whatsIncluded: [],
      }
}

/** Products and sub-categories of one division (Medusa, or demo data as fallback). */
export async function getShopData(division: Division): Promise<ShopData> {
  const catalog = await getDivisionCatalog(division)
  // PREVIEW ONLY: sample products while the admin has none in this division
  if (SHOW_PREVIEW_PRODUCTS && !catalog?.products.length) {
    return {
      products: getPreviewProducts(division),
      categories: catalog
        ? catalog.categories.map((category) => toCategory(category, division))
        : getCategoriesByDivision(division),
      source: 'preview',
    }
  }
  if (!catalog) {
    return {
      products: getProductsByDivision(division),
      categories: getCategoriesByDivision(division),
      source: 'demo',
    }
  }
  return {
    products: catalog.products.map((product, index) => toProduct(product, index)),
    categories: catalog.categories.map((category) => toCategory(category, division)),
    source: 'medusa',
  }
}

/** A product by slug: Medusa first (handle), then the demo products. */
export async function getShopProduct(slug: string): Promise<Product | undefined> {
  const product = await getMedusaProduct(slug)
  if (product) return toProduct(product, 0)
  return (SHOW_PREVIEW_PRODUCTS ? getPreviewProduct(slug) : undefined) ?? getProduct(slug)
}
