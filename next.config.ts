import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)
import { redirects } from './redirects'

const NEXT_PUBLIC_SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

// Product photos uploaded in the Medusa admin (Cloudflare R2). Set
// NEXT_PUBLIC_MEDIA_HOST (hostname only) when a custom media domain is added.
const MEDIA_HOSTS = [
  'pub-cc3f8d05a0054951b28444b20d0dff6c.r2.dev',
  process.env.NEXT_PUBLIC_MEDIA_HOST,
].filter((host): host is string => Boolean(host))

const nextConfig: NextConfig = {
  // Temporarily required on Windows until Next.js fixes Turbopack Sass resolution.
  // See: https://github.com/vercel/next.js/issues/86431
  sassOptions: {
    loadPaths: ['./node_modules/@payloadcms/ui/dist/scss/'],
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      // PREVIEW ONLY: sample product photos (public/images/demo-products)
      {
        pathname: '/images/demo-products/**',
      },
      // PREVIEW ONLY: stock photos for the sample reviews (public/images/testimonials)
      {
        pathname: '/images/testimonials/**',
      },
      // Ecozynth brand assets in public/brand (admin logos, storefront logo)
      {
        pathname: '/brand/**',
      },
      // Home hero slides (public/hero)
      {
        pathname: '/hero/**',
      },
    ],
    qualities: [75, 90, 100],
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', '') as 'http' | 'https',
        }
      }),
      ...MEDIA_HOSTS.map((hostname) => ({ hostname, protocol: 'https' as const })),
      // Thumbnails of the installation clips hosted on Wistia
      { hostname: 'embed-ssl.wistia.com', protocol: 'https' as const, pathname: '/deliveries/**' },
    ],
  },
  reactStrictMode: true,
  redirects,
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig)
