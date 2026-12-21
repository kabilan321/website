/**
 * Home page hero slides: 2 for Solar, 2 for Aqua. Kept in one file so they can
 * be moved to the admin later without changing the component.
 *
 * Photos come from src/demo/data/images.ts (1920 and 1280 px wide, 16:9 or 3:2).
 */
import { siteImages, type SiteImage } from './images'

/** A link, or an action on the same page: chat, survey / water test popup, or scroll to the savings calculator. */
export type HeroAction =
  | { label: string; href: string }
  | { label: string; action: 'chat' | 'survey' | 'water-test' | 'savings' }

export type HeroSlide = {
  id: string
  division: 'aqua' | 'solar'
  /** Small label above the headline. */
  badge: string
  /** First line of the headline (white). */
  title: string
  /** Second line of the headline, in the division colour. */
  highlight: string
  text: string
  image: SiteImage
  /** Tailwind object-position class, to keep the subject in view. */
  imagePosition?: string
  primary: HeroAction
  secondary: HeroAction
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'solar-home',
    division: 'solar',
    badge: 'Rooftop solar',
    title: 'Clean solar power',
    highlight: 'for your home.',
    text: 'On-grid, off-grid and hybrid systems, designed for your roof and your bill and installed by our own trained team.',
    image: siteImages.solarSky,
    imagePosition: 'object-[50%_35%]',
    primary: { label: 'Get a free site survey', action: 'survey' },
    secondary: { label: 'Check your savings', action: 'savings' },
  },
  {
    id: 'solar-subsidy',
    division: 'solar',
    badge: 'PM Surya Ghar subsidy',
    title: 'Get up to ₹78,000',
    highlight: 'back on home solar.',
    text: 'We help you apply for the government subsidy and net metering, so you pay less and start saving sooner.',
    image: siteImages.heroSolar,
    imagePosition: 'object-[60%_center]',
    primary: { label: 'Check eligibility', href: '/solar-subsidy' },
    secondary: { label: 'Talk to an expert', action: 'chat' },
  },
  {
    id: 'aqua-softener',
    division: 'aqua',
    badge: 'Water softeners',
    title: 'Soft water',
    highlight: 'for your whole home.',
    text: 'Automatic softeners and whole-house conditioners that stop scaling on taps, geysers and washing machines.',
    image: siteImages.heroAqua,
    primary: { label: 'Shop Aqua', href: '/aqua' },
    secondary: { label: 'Book a free water test', action: 'water-test' },
  },
  {
    id: 'aqua-shower',
    division: 'aqua',
    badge: 'Shower and tap filters',
    title: 'Kinder water',
    highlight: 'for your skin and hair.',
    text: 'Shower and tap filters that reduce chlorine and hardness, for softer hair, softer skin and no white marks.',
    image: siteImages.showerWide,
    imagePosition: 'object-[40%_center]',
    primary: { label: 'Shop shower filters', href: '/aqua?category=shower-head-filter' },
    secondary: { label: 'Find the right filter', href: '/filter-guide' },
  },
]
