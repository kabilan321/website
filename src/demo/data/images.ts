/**
 * Site photos (stock photos, see docs/image-credits.txt).
 *
 * Optimised copies live in public/images/site/<name>-<width>.webp|.jpg, made from the
 * full-size originals in /originals (not deployed). Heroes: 1920 and 1280 px wide;
 * other photos: 1200 and 800 px wide.
 */

export type SiteImage = {
  /** Base path without width/extension, e.g. /images/site/hero-solar */
  base: string
  /** Available widths, largest first. */
  widths: readonly number[]
  /** Intrinsic size of the largest file (used for width/height attributes). */
  width: number
  height: number
  alt: string
}

const hero = (name: string, height: number, alt: string): SiteImage => ({
  base: `/images/site/${name}`,
  widths: [1920, 1280],
  width: 1920,
  height,
  alt,
})

const photo = (name: string, height: number, alt: string): SiteImage => ({
  base: `/images/site/${name}`,
  widths: [1200, 800],
  width: 1200,
  height,
  alt,
})

export const siteImages = {
  heroAqua: hero(
    'hero-aqua',
    1280,
    'A boy drinking a glass of clean water in a bright, modern kitchen',
  ),
  heroSolar: hero(
    'hero-solar',
    1280,
    'A house with black solar panels on its tiled roof under a clear blue sky',
  ),
  about: photo(
    'about',
    800,
    'Solar technicians in orange safety uniforms installing panels on a large rooftop',
  ),
  subsidy: photo(
    'subsidy',
    800,
    'A happy Indian family laughing together at home',
  ),
} as const satisfies Record<string, SiteImage>

/** Blog cover photos, by post slug. Posts without one show a placeholder. */
export const blogImages: Partial<Record<string, SiteImage>> = {
  'how-much-does-rooftop-solar-cost': photo(
    'blog-solar-cost',
    900,
    'Close-up of rows of rooftop solar panels in sunlight',
  ),
  'shower-filter-buying-guide': photo(
    'blog-shower-filter',
    800,
    'A chrome shower head with water running from it',
  ),
  'net-metering-explained': photo(
    'blog-net-metering',
    800,
    'Electricity power lines and a transmission tower at sunset',
  ),
  'save-on-electricity-bills': photo(
    'blog-save-bill',
    799,
    'A hand holding energy-saving LED light bulbs',
  ),
  'protect-appliances-from-scaling': photo(
    'blog-scaling',
    801,
    'A person loading clothes into a front-loading washing machine',
  ),
}
