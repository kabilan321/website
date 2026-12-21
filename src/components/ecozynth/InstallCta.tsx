import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import type { SiteImage } from '@/demo/data/images'

import { ResponsiveImage } from './ResponsiveImage'

type InstallCtaProps = {
  title: string
  text: string
  cta: { label: string; href: string }
  image: SiteImage
  imagePosition?: string
}

/** Wide photo banner with a heading, a short line and one button on the left. */
export const InstallCta = ({ title, text, cta, image, imagePosition }: InstallCtaProps) => (
  <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink">
    <div aria-hidden className="absolute inset-0 -z-10">
      <ResponsiveImage
        className={imagePosition}
        image={image}
        sizes="(min-width: 1440px) 1340px, 100vw"
      />
    </div>
    <div
      aria-hidden
      className="absolute inset-0 -z-10"
      style={{
        background:
          'linear-gradient(90deg, color-mix(in oklab, var(--ink) 82%, transparent) 0%, color-mix(in oklab, var(--ink) 55%, transparent) 45%, transparent 80%)',
      }}
    />
    {/* Extra shade on phones, where the text covers the whole photo */}
    <div aria-hidden className="absolute inset-0 -z-10 bg-ink/45 sm:hidden" />
    <div className="flex min-h-[22rem] max-w-xl flex-col justify-center p-7 sm:min-h-[26rem] sm:p-12">
      <h2 className="text-3xl leading-tight font-semibold text-surface sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-md leading-relaxed text-surface/85">{text}</p>
      <Link
        className="mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-surface px-7 font-semibold text-ink transition-colors hover:bg-brand-green-light"
        href={cta.href}
      >
        {cta.label}
        <ArrowUpRight aria-hidden className="size-5" />
      </Link>
    </div>
  </div>
)
