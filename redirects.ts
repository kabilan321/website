import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  // Pages that were removed: send old links to where the content lives now.
  const removedPages = [
    { source: '/solar-calculator', destination: '/#savings-calculator', permanent: false },
    { source: '/water-test', destination: '/filter-guide', permanent: false },
  ]

  return [internetExplorerRedirect, ...removedPages]
}
