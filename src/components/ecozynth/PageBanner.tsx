import type { SiteImage } from '@/demo/data/images'

import { ResponsiveImage } from './ResponsiveImage'
import { Eyebrow } from './ui/Eyebrow'
import { Container } from './ui/layout'

export type PageBannerProps = {
  title: string
  /** Short label above the title. */
  eyebrow?: string
  description?: string
  /** Optional photo. Without one, the banner is a plain dark band with a soft green glow. */
  image?: SiteImage
  /** Tailwind object-position class to choose the visible part of the photo. */
  imagePosition?: string
}

/** The one page-top style used on every content page: dark band, label, title, description. */
export const PageBanner = ({
  title,
  eyebrow,
  description,
  image,
  imagePosition,
}: PageBannerProps) => (
  <section className="relative overflow-hidden bg-ink">
    {image ? (
      <>
        <div className="absolute inset-0">
          <ResponsiveImage className={imagePosition} image={image} priority sizes="100vw" />
        </div>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, color-mix(in oklab, var(--color-ink) 85%, transparent) 0%, color-mix(in oklab, var(--color-ink) 65%, transparent) 50%, color-mix(in oklab, var(--color-ink) 35%, transparent) 100%)',
          }}
        />
      </>
    ) : (
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 120% at 85% 0%, color-mix(in oklab, var(--color-brand-green-dark) 45%, transparent), transparent 70%)',
        }}
      />
    )}
    <Container className="relative py-14 sm:py-20 lg:py-24">
      {eyebrow ? <Eyebrow tone="dark">{eyebrow}</Eyebrow> : null}
      <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold text-surface sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-2xl text-surface/85 sm:text-lg">{description}</p>
      ) : null}
    </Container>
  </section>
)
