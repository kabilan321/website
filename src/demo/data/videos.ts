import type { InstallationVideo } from './types'

export const videoCategories = ['Shower filters', 'Softeners', 'Tank & tap', 'Appliances', 'Solar'] as const

export const installationVideos: InstallationVideo[] = [
  {
    id: 'v1',
    title: 'Installing the ShowerPure 15',
    category: 'Shower filters',
    duration: '3:42',
    productSlug: 'shower-pure-15',
    description:
      'Fit the ShowerPure 15 between your shower arm and shower head, seal the threads with thread tape and check for leaks. Includes a quick flush before first use.',
  },
  {
    id: 'v2',
    title: 'Replacing a shower cartridge',
    category: 'Shower filters',
    duration: '2:10',
    productSlug: 'shower-pure-cartridge-2-pack',
    description:
      'How to open the filter housing, swap in a new cartridge and close it securely. Do this when the flow drops or the recommended replacement time is up.',
  },
  {
    id: 'v3',
    title: 'Setting up the EZ Soft Pro softener',
    category: 'Softeners',
    duration: '8:25',
    productSlug: 'ez-soft-pro-whole-house-softener',
    description:
      'A walkthrough of positioning the softener, connecting the inlet, outlet and drain lines, adding salt and running the first regeneration. We recommend a plumber or our technician for whole-house connections.',
  },
  {
    id: 'v4',
    title: 'Regenerating your softener',
    category: 'Softeners',
    duration: '4:05',
    productSlug: 'ez-soft-compact-softener',
    description:
      'Learn when your softener needs regeneration, how to top up the salt and how to start a cycle so your water stays soft.',
  },
  {
    id: 'v5',
    title: 'Fitting the Tank Guard filter',
    category: 'Tank & tap',
    duration: '5:30',
    productSlug: 'tank-guard-1000',
    description:
      'Step-by-step fitting of the Tank Guard on your overhead tank line, including which way the flow should run and how to check for leaks.',
  },
  {
    id: 'v6',
    title: 'Clip-on tap filter in 60 seconds',
    category: 'Tank & tap',
    duration: '1:04',
    productSlug: 'tap-pure-mini',
    description:
      'Pick the right adapter for your tap, attach the TapPure Mini and switch between filtered and normal flow.',
  },
  {
    id: 'v7',
    title: 'Washing machine filter installation',
    category: 'Appliances',
    duration: '3:15',
    productSlug: 'wash-guard-washing-machine-filter',
    description:
      'Connect the WashGuard between the water inlet tap and your washing machine hose, then run water through to check the fittings.',
  },
  {
    id: 'v8',
    title: 'What happens on solar installation day',
    category: 'Solar',
    duration: '6:48',
    productSlug: 'home-on-grid-3kw-kit',
    description:
      'See how our team mounts the structure and panels, wires the inverter and earthing, and tests the system before handover. Solar systems are always installed by trained Ecozynth technicians.',
  },
]
