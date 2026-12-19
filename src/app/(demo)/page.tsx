import type { Metadata } from 'next'
import Link from 'next/link'

import { TileGrid } from '@/components/ecozynth/blocks'
import { DummyForm } from '@/components/ecozynth/forms/DummyForm'
import { ResponsiveImage } from '@/components/ecozynth/ResponsiveImage'
import { ProductGrid } from '@/components/ecozynth/ShopListing'
import { SolarCalculatorDemo } from '@/components/ecozynth/SolarCalculatorDemo'
import { getSolarValues } from '@/lib/solar-settings'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { cn } from '@/components/ecozynth/ui/cn'
import { Card, Container, Section, SectionHeading } from '@/components/ecozynth/ui/layout'
import { Rating } from '@/components/ecozynth/ui/Rating'
import { blogPosts } from '@/demo/data/blog'
import { blogImages, siteImages } from '@/demo/data/images'
import { aquaCategories, solarCategories } from '@/demo/data/categories'
import { products } from '@/demo/data/products'
import { testimonials } from '@/demo/data/testimonials'
import { SOLAR } from '@/demo/config'
import { formatDate, formatINR } from '@/demo/format'

export const metadata: Metadata = { title: 'Home' }

const heroes = [
  {
    division: 'aqua',
    image: siteImages.heroAqua,
    objectPosition: 'object-[70%_40%]',
    eyebrow: 'Ecozynth Aqua',
    title: 'Clean, soft water for your home',
    text: 'Water softeners and shower, tap, tank and appliance filters for Indian water conditions.',
    primary: 'Shop Aqua',
    secondary: 'Free water test',
    secondaryHref: '/water-test',
  },
  {
    division: 'solar',
    image: siteImages.heroSolar,
    objectPosition: 'object-[40%_60%]',
    eyebrow: 'Ecozynth Solar',
    title: 'Cut your electricity bill with rooftop solar',
    text: `Subsidy up to ${formatINR(SOLAR.SUBSIDY.cap)} for homes, easy EMI options and installation by our own certified team.`,
    primary: 'Shop Solar',
    secondary: 'Free site survey',
    secondaryHref: '/solar-quote',
  },
] as const

export default async function HomePage() {
  const solarValues = await getSolarValues()
  const bestsellers = [...products].sort((a, b) => a.featuredRank - b.featuredRank).slice(0, 8)

  return (
    <>
      <h1 className="sr-only">Ecozynth: water and solar solutions</h1>

      {/* Dual hero */}
      <Section className="pt-6 sm:pt-8">
        <Container className="grid gap-4 md:grid-cols-2">
          {heroes.map((hero) => (
            <Card className="flex flex-col overflow-hidden" key={hero.division}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResponsiveImage className={hero.objectPosition} image={hero.image} priority sizes="(min-width: 768px) 50vw, 100vw" />
                {/* Dark gradient at the bottom keeps the white heading readable on bright photos. */}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span
                    className={cn(
                      'inline-flex rounded-full px-3 py-1 text-xs font-semibold text-surface',
                      hero.division === 'aqua' ? 'bg-aqua' : 'bg-solar',
                    )}
                  >
                    {hero.eyebrow}
                  </span>
                  <h2 className="mt-2 text-2xl font-semibold text-surface drop-shadow-sm sm:text-3xl">{hero.title}</h2>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-muted">{hero.text}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <ButtonLink href={`/${hero.division}`}>{hero.primary}</ButtonLink>
                  <ButtonLink href={hero.secondaryHref} variant="outline">
                    {hero.secondary}
                  </ButtonLink>
                </div>
              </div>
            </Card>
          ))}
        </Container>
      </Section>

      {/* Trust strip */}
      <Container>
        <TileGrid
          columns={4}
          items={[
            { title: 'Free shipping', text: 'Lorem ipsum above ₹999', icon: 'truck' },
            { title: 'Genuine warranty', text: 'Lorem ipsum dolor sit', icon: 'shield' },
            { title: 'Expert installation', text: 'Lorem ipsum dolor sit', icon: 'wrench' },
            { title: 'Support 6 days a week', text: 'Lorem ipsum dolor sit', icon: 'headset' },
          ]}
        />
      </Container>

      <Section>
        <Container>
          <SectionHeading action={<Link className="text-brand-green-dark underline" href="/aqua">View all</Link>} title="Shop Aqua by category" />
          <TileGrid
            columns={4}
            items={aquaCategories.map((c) => ({ title: c.name, text: c.description, icon: c.icon, tone: 'aqua' as const, href: `/aqua?category=${c.slug}` }))}
          />
        </Container>
      </Section>

      <Section alt>
        <Container>
          <SectionHeading action={<Link className="text-brand-green-dark underline" href="/solar">View all</Link>} title="Shop Solar by category" />
          <TileGrid
            items={solarCategories.map((c) => ({ title: c.name, text: c.description, icon: c.icon, tone: 'solar' as const, href: `/solar?category=${c.slug}` }))}
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." title="Bestsellers" />
          <ProductGrid products={bestsellers} />
        </Container>
      </Section>

      <Section alt>
        <Container>
          <SectionHeading
            action={<ButtonLink href="/water-test">Book a free water test</ButtonLink>}
            title="Hard water problems we solve"
          />
          <TileGrid
            items={['Hair fall', 'Dry skin', 'White scaling', 'Stained tiles', 'Bad taste', 'Appliance damage'].map((t) => ({
              title: t,
              text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
              icon: 'droplet' as const,
              tone: 'aqua' as const,
            }))}
          />
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">How much can solar save you?</h2>
            <p className="mt-2 text-muted">Lorem ipsum dolor sit amet. Move the slider to see an illustrative estimate.</p>
          </div>
          <SolarCalculatorDemo compact values={solarValues} />
        </Container>
      </Section>

      <Section alt>
        <Container>
          <SectionHeading title="Why Ecozynth" />
          <TileGrid
            columns={4}
            items={[
              { title: 'Lorem ipsum quality', text: 'Dolor sit amet consectetur.', icon: 'badge' },
              { title: 'Lorem ipsum service', text: 'Dolor sit amet consectetur.', icon: 'headset' },
              { title: 'Lorem ipsum warranty', text: 'Dolor sit amet consectetur.', icon: 'shield' },
              { title: 'Lorem ipsum experts', text: 'Dolor sit amet consectetur.', icon: 'wrench' },
            ]}
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="What customers say" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.id}>
                <Card className="h-full p-4">
                  <Rating showValue={false} value={t.rating} />
                  <p className="mt-2">“{t.quote}”</p>
                  <p className="mt-3 text-sm text-muted">
                    {t.name}, {t.city}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section alt>
        <Container>
          <SectionHeading action={<Link className="text-brand-green-dark underline" href="/blog">All articles</Link>} title="From the blog" />
          <TileGrid
            items={blogPosts.slice(0, 3).map((p) => ({
              title: p.title,
              text: p.excerpt,
              meta: `${p.category} · ${formatDate(p.date)}`,
              href: `/blog/${p.slug}`,
              icon: 'file' as const,
              image: blogImages[p.slug],
            }))}
            withImage
          />
        </Container>
      </Section>

      <Section>
        <Container className="max-w-2xl text-center">
          <h2 className="text-xl font-semibold sm:text-2xl">Get tips and offers</h2>
          <p className="mt-2 text-muted">Lorem ipsum dolor sit amet. No spam, unsubscribe anytime.</p>
          <DummyForm
            className="mt-6 text-left"
            collection="newsletter-subscribers"
            fields={[{ name: 'email', label: 'Email address', type: 'email', required: true, full: true }]}
            submitLabel="Subscribe"
            successTitle="You're subscribed!"
          />
        </Container>
      </Section>
    </>
  )
}
