import { Droplets, FlaskConical, Hammer, RefreshCw, Wrench } from 'lucide-react'
import type { Metadata } from 'next'

import { ServicePage, type ServicePageConfig } from '@/components/ecozynth/service/ServicePage'
import { siteImages } from '@/demo/data/images'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Aqua Service & AMC',
  description:
    'Installation, repair, cartridge replacement and AMC plans for Ecozynth water softeners and filters.',
}

const config: Omit<ServicePageConfig, 'products'> = {
  division: 'Aqua',
  banner: { image: siteImages.bannerAquaService, eyebrow: 'Water softeners and filters' },
  title: 'Aqua service',
  description:
    'Installation, repairs, cartridge changes and yearly care for your water softener and filters.',
  intro: {
    title: 'Keep your water soft and clean',
    text: 'Our trained technicians install, service and repair Ecozynth softeners and filters at your home. Book a one-time visit or choose an AMC plan for regular care.',
    points: ['Trained technicians', 'Genuine cartridges', 'Visit at your time'],
    whatsappText: 'Hi Ecozynth, I need a service for my water softener or filter.',
  },
  formText:
    'Tell us which product needs care. A photo of it helps our technician bring the right parts.',
  otherBrandsLabel: 'softener or filter',
  services: [
    {
      icon: Wrench,
      title: 'Installation',
      text: 'Fitting of softeners, whole-house conditioners, shower and tap filters.',
    },
    {
      icon: Hammer,
      title: 'Repair',
      text: 'Low flow, leaks, valve or timer problems fixed at your home.',
    },
    {
      icon: RefreshCw,
      title: 'Cartridge replacement',
      text: 'Genuine replacement cartridges, fitted and checked.',
    },
    {
      icon: Droplets,
      title: 'Softener servicing',
      text: 'Resin cleaning, salt top-up and a check of the control valve.',
    },
    {
      icon: FlaskConical,
      title: 'Water hardness test',
      text: 'We test your water and check the product is still doing its job.',
    },
  ],
  guide: {
    label: 'Care guide',
    title: 'When to replace cartridges and service your softener',
    text: 'A rough guide. The right time depends on your water and how much you use, so also check your product manual.',
    columns: ['Product', 'When to act'],
    rows: [
      {
        title: 'Shower filter cartridge',
        text: 'Usually every 4–6 months, depending on use. Replace sooner if the chlorine smell or dryness comes back.',
      },
      {
        title: 'Tap filter cartridge',
        text: 'When the flow drops or the taste changes. Check the interval in your product manual.',
      },
      {
        title: 'Water softener salt',
        text: 'Check the brine tank every month and top up when the salt runs low.',
      },
      {
        title: 'Water softener service',
        text: 'Book a visit if white marks come back, soap stops lathering or the water feels hard again.',
      },
      {
        title: 'Whole-house conditioner',
        text: 'A yearly check keeps it working well, or sooner if scaling returns.',
      },
    ],
  },
  plansTitle: 'Yearly care for your water products',
  plansText:
    'Choose the plan that suits your home. Our team will share the price for your product on the call.',
  plans: [
    {
      name: 'Basic Care',
      tagline: 'For filters and light use',
      includes: [
        '1 service visit a year',
        'Cleaning and a full performance check',
        'Water hardness test',
      ],
    },
    {
      name: 'Standard Care',
      tagline: 'For softeners and filters in daily use',
      includes: [
        '2 service visits a year',
        '1 replacement cartridge included',
        'Water hardness test at every visit',
      ],
    },
    {
      name: 'Complete Care',
      tagline: 'For softeners and heavy use',
      includes: [
        '4 service visits a year',
        'Cartridges and standard parts, as per plan terms',
        'Priority support',
      ],
    },
  ],
  stepsTitle: 'From booking to soft water',
  steps: [
    {
      title: 'Tell us the product',
      text: 'Fill in the form, or WhatsApp us a photo of your softener or filter.',
    },
    {
      title: 'We confirm the visit',
      text: 'We check which cartridges or parts are needed and agree a time.',
    },
    {
      title: 'Technician at your home',
      text: 'A trained technician fits, cleans or repairs, with genuine cartridges.',
    },
    {
      title: 'Water tested',
      text: 'We test the water hardness and show you the result before we leave.',
    },
  ],
  requestTypes: [
    'Installation',
    'Repair',
    'Cartridge replacement',
    'Softener servicing',
    'Water hardness test',
    'AMC plan',
  ],
  referencePrefix: 'AS',
}

export default async function AquaServicePage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>
}) {
  const [{ products }, { plan }] = await Promise.all([getShopData('aqua'), searchParams])
  return (
    <ServicePage
      config={{ ...config, products: products.map((p) => p.name) }}
      selectedPlan={plan}
    />
  )
}
