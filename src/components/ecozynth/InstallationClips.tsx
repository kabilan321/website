'use client'

import { Play } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import type { InstallationClip } from '@/demo/data/installation-clips'

/** Wistia player options for every clip: brand green, loop, no big title bar. */
const playerUrl = (id: string) =>
  `https://fast.wistia.net/embed/iframe/${id}?autoPlay=true&muted=true&endVideoBehavior=loop&playerColor=3E8E3E&volumeControl=false&settingsControl=false&fitStrategy=cover`

/**
 * "Recent installations": a grid of clip cards (2 per row on phones, 3 on tablets, 4 on desktops).
 * Only a thumbnail loads at first; the Wistia player loads when a card is tapped.
 */
export const InstallationClips = ({
  clips,
  title = 'Our recent installations',
  intro,
}: {
  clips: InstallationClip[]
  title?: string
  intro?: string
}) => {
  const [playing, setPlaying] = useState<string | null>(null)
  if (!clips.length) return null
  return (
    <section aria-labelledby="install-clips-title" className="mt-10">
      <h2 className="text-xl font-semibold sm:text-2xl" id="install-clips-title">
        {title}
      </h2>
      {intro ? <p className="mt-1 text-muted">{intro}</p> : null}
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {clips.map((clip) => (
          <li className="group/card" key={clip.id}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-alt shadow-sm ring-1 ring-line transition group-hover/card:shadow-lg">
              {playing === clip.id ? (
                <iframe
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                  src={playerUrl(clip.id)}
                  title={clip.caption}
                />
              ) : (
                <button
                  aria-label={`Play video: ${clip.caption}`}
                  className="group absolute inset-0 size-full"
                  onClick={() => setPlaying(clip.id)}
                  type="button"
                >
                  <Image
                    alt=""
                    className="object-cover transition duration-500 group-hover:scale-105"
                    fill
                    sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    src={clip.thumbnail}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                  <span className="absolute top-1/2 left-1/2 inline-flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-green-dark text-surface shadow-lg ring-4 ring-surface/40 transition group-hover:scale-110 sm:size-16">
                    <Play aria-hidden className="ml-1 size-6 fill-current" />
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-ink/70 px-2 py-0.5 text-xs font-medium text-surface">
                    0:{String(clip.seconds).padStart(2, '0')}
                  </span>
                </button>
              )}
            </div>
            <p className="mt-3 font-semibold text-ink sm:text-base">{clip.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
