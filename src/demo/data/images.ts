/**
 * Site photos. Every photo is a free stock photo (Unsplash or Pexels licence); sources,
 * photographers and licences are listed in docs/IMAGE_CREDITS.md. Each page uses its own photo.
 * These are temporary until Ecozynth supplies its own photos.
 *
 * Optimised copies live in public/images/site/<name>-<width>.webp|.jpg, made from the
 * full-size originals in /originals (not deployed).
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

export const siteImages = {
  heroSolar: {
    base: '/images/site/hero-solar',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Technicians laying rows of solar panels on a large flat concrete rooftop',
  },
  solarSky: {
    base: '/images/site/solar-sky',
    widths: [1920, 1280],
    width: 1920,
    height: 1080,
    alt: 'Rows of rooftop solar panels under a blue sky with white clouds',
  },
  heroAqua: {
    base: '/images/site/hero-aqua',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Home kitchen with red cabinets, a sink and a wall-mounted water purifier',
  },
  showerWide: {
    base: '/images/site/shower-wide',
    widths: [1920, 1280],
    width: 1920,
    height: 1080,
    alt: 'Hand shower spraying water in a white-tiled bathroom',
  },
  bannerAbout: {
    base: '/images/site/banner-about',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Four technicians in hard hats and safety vests holding up a solar panel on a rooftop',
  },
  bannerCommercial: {
    base: '/images/site/banner-commercial',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Aerial view of factory buildings with solar panels covering their roofs',
  },
  bannerSolarService: {
    base: '/images/site/banner-solar-service',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Technician cleaning rooftop solar panels with a long-handled mop',
  },
  bannerAquaService: {
    base: '/images/site/banner-aqua-service',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Plumber with a toolbox working on water pipes in a bathroom',
  },
  bannerDealer: {
    base: '/images/site/banner-dealer',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Smiling shop owner in a silk sari standing beside stocked shelves in her store',
  },
  bannerBulk: {
    base: '/images/site/banner-bulk',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'High-rise apartment buildings under a blue sky',
  },
  bannerContact: {
    base: '/images/site/banner-contact',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Customer support agent wearing a headset at her desk in a bright office',
  },
  bannerFilterGuide: {
    base: '/images/site/banner-filter-guide',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Chrome kitchen tap running water into a steel sink',
  },
  bannerSubsidy: {
    base: '/images/site/banner-subsidy',
    widths: [1920, 1280],
    width: 1920,
    height: 1280,
    alt: 'Aerial view of a house terrace with rooftop solar panels',
  },
  homeCleanEnergy: {
    base: '/images/site/home-clean-energy',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Gloved hands fitting a solar panel onto its mounting rail',
  },
  homeCta: {
    base: '/images/site/home-cta',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Solar panels in front of trees at a golden, misty sunrise',
  },
  cardSolar: {
    base: '/images/site/card-solar',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Solar panels mounted on the roof of a blue-walled house',
  },
  cardAqua: {
    base: '/images/site/card-aqua',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Woman loading laundry into a front-load washing machine',
  },
  aboutWho: {
    base: '/images/site/about-who',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Installation team fitting solar panels across a large factory roof',
  },
  serviceCardAqua: {
    base: '/images/site/service-card-aqua',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Water filter fitted on a kitchen tap, filling a steel bottle',
  },
  serviceCardSolar: {
    base: '/images/site/service-card-solar',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Technician in gloves using a power drill on rooftop solar panels',
  },
  solarPanels: {
    base: '/images/site/solar-panels',
    widths: [900, 600],
    width: 900,
    height: 1125,
    alt: 'Close-up of solar panels under a bright blue sky',
  },
} as const satisfies Record<string, SiteImage>

/** Blog cover photos, by post slug. */
export const blogImages: Partial<Record<string, SiteImage>> = {
  'signs-your-home-has-hard-water': {
    base: '/images/site/blog-hard-water',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Close-up of a tap with water dripping from the spout',
  },
  'how-much-does-rooftop-solar-cost': {
    base: '/images/site/blog-solar-cost',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Rooftop solar panels catching the daylight',
  },
  'shower-filter-buying-guide': {
    base: '/images/site/blog-shower-filter',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Rain shower head with water flowing',
  },
  'net-metering-explained': {
    base: '/images/site/blog-net-metering',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Rows of electricity meters wired up on the wall of an apartment block',
  },
  'save-on-electricity-bills': {
    base: '/images/site/blog-save-bill',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Hand holding an LED light bulb',
  },
  'protect-appliances-from-scaling': {
    base: '/images/site/blog-scaling',
    widths: [1200, 800],
    width: 1200,
    height: 800,
    alt: 'Bathroom with a wall-mounted electric water heater and a washing machine',
  },
}
