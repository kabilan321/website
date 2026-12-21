import type { Metadata } from 'next'

import { PageShell } from '@/components/ecozynth/blocks'
import { InstallationClips } from '@/components/ecozynth/InstallationClips'
import { ButtonLink } from '@/components/ecozynth/ui/Button'
import { Card } from '@/components/ecozynth/ui/layout'
import { installationClips } from '@/demo/data/installation-clips'

export const metadata: Metadata = { title: 'Installation Videos' }

export default function InstallationVideosPage() {
  return (
    <PageShell
      description="See real solar systems installed by the Ecozynth team: rooftop panels, inverters and wiring."
      title="Installation videos"
    >
      <InstallationClips clips={installationClips} intro="Tap a clip to play." />
      <Card className="mt-10 flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">Prefer a technician?</h2>
          <p className="text-sm text-muted">
            Our trained team can fit your water softener or filter for you. Solar systems are always
            installed by Ecozynth technicians.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/aqua-service">Book an Aqua visit</ButtonLink>
          <ButtonLink href="/solar-service" variant="outline">
            Book a Solar visit
          </ButtonLink>
        </div>
      </Card>
    </PageShell>
  )
}
