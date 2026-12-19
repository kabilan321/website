import type { Category, Division } from './types'

export const aquaCategories: Category[] = [
  { slug: 'water-softeners', name: 'Water Softeners', division: 'aqua', icon: 'softener', description: 'Treat hard water for the whole house.' },
  { slug: 'tank-filters', name: 'Tank Filters', division: 'aqua', icon: 'tank', description: 'Clean water from overhead and sump tanks.' },
  { slug: 'shower-filters', name: 'Shower Filters', division: 'aqua', icon: 'shower', description: 'Less chlorine and hardness for softer hair and skin.' },
  { slug: 'tap-filters', name: 'Tap Filters', division: 'aqua', icon: 'tap', description: 'Filtered water at kitchen and wash-basin taps.' },
  { slug: 'appliance-filters', name: 'Appliance Filters', division: 'aqua', icon: 'appliance', description: 'Protect washing machines and geysers from scale.' },
  { slug: 'replacement-cartridges', name: 'Replacement Cartridges', division: 'aqua', icon: 'cartridge', description: 'Genuine refills for every Ecozynth filter.' },
  { slug: 'water-testers', name: 'Water Testers', division: 'aqua', icon: 'tester', description: 'Check TDS and hardness at home.' },
  { slug: 'accessories', name: 'Accessories', division: 'aqua', icon: 'accessory', description: 'Fittings, adapters and spares.' },
]

export const solarCategories: Category[] = [
  { slug: 'residential-on-grid-kits', name: 'Residential On-Grid Kits', division: 'solar', icon: 'home-solar', description: 'Rooftop solar for homes on the grid, with net metering.' },
  { slug: 'hybrid-kits', name: 'Hybrid Kits (with battery)', division: 'solar', icon: 'battery', description: 'Solar with battery backup for power cuts.' },
  { slug: 'commercial-kits', name: 'Commercial Kits', division: 'solar', icon: 'factory', description: 'Solar for shops, offices and factories.' },
  { slug: 'inverters', name: 'Inverters', division: 'solar', icon: 'inverter', description: 'On-grid and hybrid inverters.' },
  { slug: 'panels', name: 'Panels', division: 'solar', icon: 'panel', description: 'Mono PERC and bifacial solar panels.' },
  { slug: 'solar-accessories', name: 'Accessories', division: 'solar', icon: 'cable', description: 'Cables, mounting structures and meters.' },
]

export const categories: Category[] = [...aquaCategories, ...solarCategories]

export const getCategory = (slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug)

export const getCategoriesByDivision = (division: Division): Category[] =>
  division === 'aqua' ? aquaCategories : solarCategories
