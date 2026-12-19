import type { Metadata } from 'next'

import { PageShell, TileGrid } from '@/components/ecozynth/blocks'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { getProduct } from '@/demo/data/products'
import { installationVideos } from '@/demo/data/videos'

export const metadata: Metadata = { title: 'Installation Videos' }

export default function InstallationVideosPage() {
  return (
    <PageShell
      crumbs={[{ label: 'Support' }, { label: 'Installation videos' }]}
      description="Short, step-by-step videos to help you install, maintain and get the most from your Ecozynth products."
      title="Installation videos"
    >
      <TileGrid
        items={installationVideos.map((v) => {
          const product = getProduct(v.productSlug)
          return {
            title: v.title,
            text: v.description,
            meta: product ? `${v.category} · ${v.duration} · ${product.name}` : `${v.category} · ${v.duration}`,
            icon: 'video' as const,
            tone: product?.division,
            href: product ? `/product/${product.slug}` : undefined,
          }
        })}
        withImage
      />
      <Card className="mt-10 flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">Prefer a technician?</h2>
          <p className="text-sm text-muted">
            Book an installation visit and our trained team will fit the product for you. Solar systems are always
            installed by Ecozynth technicians.
          </p>
        </div>
        <ButtonLink href="/service-request">Book installation</ButtonLink>
      </Card>
    </PageShell>
  )
}
