import { Activity, Cpu, Gauge, ShieldCheck, SprayCan, Wrench } from 'lucide-react'
import type { Metadata } from 'next'

import { ServicePage, type ServicePageConfig } from '@/components/ecozynth/service/ServicePage'
import { siteImages } from '@/demo/data/images'
import { getShopData } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Solar Service & AMC',
  description:
    'Panel cleaning, inverter checks, repairs and AMC plans for rooftop solar systems in Bengaluru.',
}

const config: Omit<ServicePageConfig, 'products'> = {
  division: 'Solar',
  banner: {
    image: siteImages.bannerSolarService,
    eyebrow: 'Rooftop solar',
    imagePosition: 'object-[60%_center]',
  },
  title: 'Solar service',
  description:
    'Cleaning, checks and repairs that keep your rooftop solar producing the most power.',
  intro: {
    title: 'Get the most from your solar',
    text: 'Dust, loose wiring and inverter faults quietly cut your savings. Our technicians clean, check and repair your system, with one-time visits or a yearly AMC plan.',
    points: ['Trained technicians', 'Generation report', 'Net meter help'],
    whatsappText: 'Hi Ecozynth, I need a service for my solar system.',
  },
  formText:
    'Tell us your system size and what you have noticed. A photo of the inverter screen helps.',
  otherBrandsLabel: 'solar system',
  services: [
    {
      icon: SprayCan,
      title: 'Panel cleaning',
      text: 'Safe cleaning of panels to remove dust and bird droppings.',
    },
    {
      icon: Cpu,
      title: 'Inverter check and repair',
      text: 'Error codes, tripping and inverter faults checked and fixed.',
    },
    {
      icon: Activity,
      title: 'Low generation check',
      text: 'We find out why your system is producing less than expected.',
    },
    {
      icon: ShieldCheck,
      title: 'Wiring and safety check',
      text: 'ACDB, DCDB, earthing and connectors checked for safety.',
    },
    {
      icon: Gauge,
      title: 'Net meter support',
      text: 'Help with net meter readings and BESCOM paperwork.',
    },
    {
      icon: Wrench,
      title: 'Installation and shifting',
      text: 'Installing a system bought from us, or moving panels when you rebuild or repair the roof.',
    },
  ],
  guide: {
    label: 'Quick check',
    title: 'Is your system underperforming?',
    text: 'In Bengaluru, a rooftop system typically makes about 4 units per kW per day on average across the year, less on cloudy and rainy days. If yours makes clearly less, look for these signs.',
    columns: ['What you notice', 'What to do'],
    rows: [
      {
        title: 'Generation has dropped',
        text: 'Compare with the same month last year. A clear drop needs a check.',
      },
      {
        title: 'Inverter error or tripping',
        text: 'Note the error code and WhatsApp us a photo of the inverter screen.',
      },
      {
        title: 'Dusty panels or bird droppings',
        text: 'Dirt is a common cause of lower output. Book a cleaning visit.',
      },
      {
        title: 'Net meter and inverter readings do not match',
        text: 'We check both readings and help you take it up with BESCOM.',
      },
      {
        title: 'New shade on the panels',
        text: 'A tree, water tank or new building can cut output. We can suggest a fix.',
      },
    ],
  },
  plansTitle: 'Yearly care for your solar system',
  plansText:
    'Choose the plan that suits your system. Our team will share the price for your system size on the call.',
  plans: [
    {
      name: 'Basic AMC',
      tagline: 'For small home systems',
      includes: [
        '2 panel cleaning visits a year',
        'Inverter and wiring health check',
        'Generation report',
      ],
    },
    {
      name: 'Standard AMC',
      tagline: 'For most home systems',
      includes: [
        '4 panel cleaning visits a year',
        'Inverter, ACDB, DCDB and earthing check',
        'Generation report after every visit',
      ],
    },
    {
      name: 'Complete AMC',
      tagline: 'For large homes and businesses',
      includes: [
        'Monthly panel cleaning',
        'All checks plus minor repairs',
        'Priority breakdown support',
      ],
    },
  ],
  stepsTitle: 'From booking to full power',
  steps: [
    {
      title: 'Share your system details',
      text: 'Fill in the form with your system size, or WhatsApp us a photo of the inverter screen.',
    },
    {
      title: 'We call to confirm',
      text: 'Our team confirms the date and checks your system details.',
    },
    {
      title: 'Technician visits',
      text: 'A trained technician cleans, checks and fixes your system.',
    },
    {
      title: 'Report shared',
      text: 'You get a short report of the work done and your generation.',
    },
  ],
  requestTypes: [
    'Installation',
    'Panel cleaning',
    'Inverter problem',
    'Low generation',
    'Wiring or safety check',
    'Net meter support',
    'AMC plan',
  ],
  referencePrefix: 'SS',
}

export default async function SolarServicePage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>
}) {
  const [{ products }, { plan }] = await Promise.all([getShopData('solar'), searchParams])
  return (
    <ServicePage
      config={{ ...config, products: products.map((p) => p.name) }}
      selectedPlan={plan}
    />
  )
}
