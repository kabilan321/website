import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { BlogCard } from '@/components/ecozynth/BlogCard'
import { TileGrid } from '@/components/ecozynth/blocks'
import { CleanEnergySection, cleanEnergyPoints } from '@/components/ecozynth/CleanEnergySection'
import { InstallCta } from '@/components/ecozynth/InstallCta'
import { HeroCards } from '@/components/ecozynth/HeroCards'
import { HomeHero } from '@/components/ecozynth/HomeHero'
import { ProductTabs } from '@/components/ecozynth/ProductTabs'
import { SAVINGS_SECTION_ID } from '@/components/ecozynth/savings/scroll'
import { QuickSavingsCalculator } from '@/components/ecozynth/savings/QuickSavingsCalculator'
import { SolarFacts } from '@/components/ecozynth/SolarFacts'
import { TestimonialShowcase } from '@/components/ecozynth/TestimonialShowcase'
import { getShopData } from '@/lib/catalog'
import { getSolarValues } from '@/lib/solar-settings'
import { Container, Section } from '@/components/ecozynth/ui/layout'
import { AquaBand } from '@/components/ecozynth/AquaBand'
import { HomeHeading } from '@/components/ecozynth/HomeHeading'
import { heroSlides } from '@/demo/data/hero-slides'
import { blogPosts } from '@/demo/data/blog'
import { blogImages, siteImages } from '@/demo/data/images'
import type { Product } from '@/demo/data/types'
import { testimonials } from '@/demo/data/testimonials'
import { Eyebrow } from '@/components/ecozynth/ui/Eyebrow'

export const metadata: Metadata = { title: 'Home' }

/** The 4 most popular products of a division: one full row on desktop. */
const topProducts = (list: Product[]) =>
  [...list].sort((a, b) => a.featuredRank - b.featuredRank).slice(0, 4)

export default async function HomePage() {
  const [solarValues, solarShop, aquaShop] = await Promise.all([
    getSolarValues(),
    getShopData('solar'),
    getShopData('aqua'),
  ])

  return (
    <>
      <HomeHero slides={heroSlides}>
        <HeroCards />
      </HomeHero>

      {/* Solar in numbers */}
      <Section>
        <Container>
          <HomeHeading
            eyebrow="Solar in numbers"
            text="What rooftop solar can do for a typical home. Your exact numbers come from a free site survey."
            title="What solar does for your home"
          />
          <SolarFacts values={solarValues} />
        </Container>
      </Section>

      {/* Clean energy: three points and a photo */}
      <Section>
        <Container>
          <CleanEnergySection
            cta={{ label: 'Book a free site survey', href: '/solar-quote' }}
            image={siteImages.homeCleanEnergy}
            points={cleanEnergyPoints}
            title="Solar and soft water, installed by one Bengaluru team"
          />
        </Container>
      </Section>

      {/* Our products: Solar / Aqua tabs */}
      <Section>
        <Container>
          <HomeHeading
            centered
            eyebrow="Our products"
            text="Pick a range to see our most popular products."
            title="Shop Solar and Aqua"
          />
          <ProductTabs
            tabs={[
              {
                division: 'solar',
                label: 'Solar',
                href: '/solar',
                products: topProducts(solarShop.products),
              },
              {
                division: 'aqua',
                label: 'Aqua',
                href: '/aqua',
                products: topProducts(aquaShop.products),
              },
            ]}
          />
        </Container>
      </Section>

      {/* Solar savings calculator (the hero's "Check your savings" scrolls here) */}
      <Section
        alt
        className="scroll-mt-20 focus:outline-none"
        id={SAVINGS_SECTION_ID}
        tabIndex={-1}
      >
        <Container>
          <HomeHeading
            centered
            eyebrow="Savings calculator"
            text="Enter your monthly electricity bill to see the system size, savings, subsidy and payback for your home."
            title="How much can solar save you?"
          />
          <QuickSavingsCalculator values={solarValues} />
        </Container>
      </Section>

      <Section alt>
        <Container>
          <HomeHeading eyebrow="Why Ecozynth" title="One team for clean water and clean power" />
          <TileGrid
            columns={4}
            items={[
              {
                title: 'Water and solar, one team',
                text: 'Softeners, filters and rooftop solar from one company you can call.',
                icon: 'badge',
              },
              {
                title: 'Our own installers',
                text: 'Trained technicians fit solar systems and whole-house softeners.',
                icon: 'wrench',
              },
              {
                title: 'Subsidy help',
                text: 'We guide homeowners through the PM Surya Ghar application and net metering.',
                icon: 'shield',
              },
              {
                title: 'Support after you buy',
                text: 'Service visits, AMC plans and replacement cartridges when you need them.',
                icon: 'headset',
              },
            ]}
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <TestimonialShowcase testimonials={testimonials} />
        </Container>
      </Section>

      {/* Aqua: hard water help */}
      <Section>
        <Container>
          <AquaBand />
        </Container>
      </Section>

      <Section alt>
        <Container>
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>From the blog</Eyebrow>
              <h2 className="mt-2 max-w-2xl text-3xl leading-tight font-semibold sm:text-4xl">
                Guides for softer water and lower power bills
              </h2>
            </div>
            <Link
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-line bg-surface px-5 font-semibold text-ink transition-colors hover:border-brand-green-dark hover:text-brand-green-dark"
              href="/blog"
            >
              All articles
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <BlogCard image={blogImages[post.slug]} post={post} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Book your installation */}
      <Section className="pt-0 sm:pt-0">
        <Container>
          <InstallCta
            cta={{ label: 'Book a free site survey', href: '/solar-quote' }}
            image={siteImages.homeCta}
            imagePosition="-scale-x-100 object-[50%_55%]"
            text="Our team designs, installs and maintains your rooftop solar, so you get steady power, lower monthly bills and an easy switch to clean energy."
            title="Book your solar installation now!"
          />
        </Container>
      </Section>
    </>
  )
}
