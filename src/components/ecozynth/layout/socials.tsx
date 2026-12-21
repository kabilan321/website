import { Facebook, Instagram, Linkedin, Youtube, type LucideIcon } from 'lucide-react'

import { SOCIAL_LINKS } from '@/demo/config'

/** The X (formerly Twitter) logo; lucide only has the old bird. */
const XLogo = ({ className }: { className?: string }) => (
  <svg aria-hidden className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.9 2H22l-7.2 8.2L23.3 22h-6.6l-5.2-6.8L5.5 22H2.4l7.7-8.8L1.9 2h6.8l4.7 6.2L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
  </svg>
)

/** Social profiles for the footer and mobile menu. Only those with a real link are shown. */
export const socialProfiles: { label: string; icon: LucideIcon | typeof XLogo; href: string }[] = [
  { label: 'Facebook', icon: Facebook, href: SOCIAL_LINKS.facebook },
  { label: 'Instagram', icon: Instagram, href: SOCIAL_LINKS.instagram },
  { label: 'YouTube', icon: Youtube, href: SOCIAL_LINKS.youtube },
  { label: 'LinkedIn', icon: Linkedin, href: SOCIAL_LINKS.linkedin },
  { label: 'X', icon: XLogo, href: SOCIAL_LINKS.x },
].filter((s) => s.href !== '')
