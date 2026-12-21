import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { TextSection } from '@/components/ecozynth/blocks'
import { PageBanner } from '@/components/ecozynth/PageBanner'
import { cn } from '@/components/ecozynth/ui/cn'
import { Container } from '@/components/ecozynth/ui/layout'
import { POLICY_LAST_UPDATED, policies, policySectionId } from '@/demo/data/policies'
import { policySlugs } from '@/demo/routes'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return policySlugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug
  const policy = policySlugs.find((p) => p.slug === slug)
  if (!policy) return { title: 'Policy' }
  return { title: policy.label, description: policies[policy.slug].summary }
}

export default async function PolicyPage({ params }: Props) {
  const slug = (await params).slug
  const policy = policySlugs.find((p) => p.slug === slug)
  if (!policy) notFound()
  const { summary, sections } = policies[policy.slug]

  return (
    <>
      <PageBanner
        description={`${summary} Last updated: ${POLICY_LAST_UPDATED}.`}
        eyebrow="Policies"
        title={policy.label}
      />
      <Container className="pt-10 pb-16 sm:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)_15rem] xl:gap-12">
          <nav aria-label="Policies">
            <ul className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
              {policySlugs.map((p) => (
                <li className="shrink-0" key={p.slug}>
                  <Link
                    aria-current={p.slug === slug ? 'page' : undefined}
                    className={cn(
                      'flex min-h-11 items-center rounded-[var(--radius-ui)] px-3 text-sm whitespace-nowrap',
                      p.slug === slug
                        ? 'bg-brand-green-light font-medium text-brand-green-dark'
                        : 'border border-line hover:bg-surface-hover lg:border-0',
                    )}
                    href={`/policies/${p.slug}`}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Values still marked PLACEHOLDER are listed in docs/POLICY_PLACEHOLDERS.md. */}
          <nav
            aria-label="On this page"
            className="h-fit rounded-[var(--radius-card)] border border-line p-4 xl:sticky xl:top-24 xl:order-last"
          >
            <p className="mb-2 text-sm font-semibold">Contents</p>
            <ol className="list-decimal pl-5 text-sm xl:space-y-1">
              {sections.map((s) => (
                <li key={s.title}>
                  <a
                    className="inline-flex min-h-11 items-center text-brand-green-dark hover:underline xl:min-h-0"
                    href={`#${policySectionId(s.title)}`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="min-w-0 max-w-3xl">
            {sections.map((s) => (
              <TextSection
                id={policySectionId(s.title)}
                key={s.title}
                paragraphs={s.paragraphs}
                title={s.title}
              />
            ))}
          </article>
        </div>
      </Container>
    </>
  )
}
