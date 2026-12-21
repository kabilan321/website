import type { BlogPost, BlogSection } from './types'

/** Builds a section with an id derived from its heading (used for the contents links). */
const section = (heading: string, level: 2 | 3, paragraphs: string[]): BlogSection => ({
  id: heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
  heading,
  level,
  paragraphs,
})

export const blogCategories = ['Hard Water', 'Solar Basics', 'Savings', 'How-to'] as const

export const blogPosts: BlogPost[] = [
  {
    slug: 'signs-your-home-has-hard-water',
    title: '7 signs your home has hard water',
    category: 'Hard Water',
    date: '2026-10-28',
    readTime: '5 min read',
    excerpt:
      'White marks on taps, soap that will not lather and dry, frizzy hair are all clues. Here is how to spot hard water at home and what to do about it.',
    featured: true,
    sections: [
      section('What is hard water?', 2, [
        'Hard water is water that carries a high amount of dissolved minerals, mainly calcium and magnesium. It is common in homes that use borewell water, and many municipal supplies are hard too.',
        'Hard water is not usually a health risk to drink, but it is tough on your skin, hair, bathroom fittings and appliances. The good news is that the signs are easy to spot once you know what to look for.',
      ]),
      section('1. White scaling on taps and tiles', 3, [
        'A chalky white or yellowish layer on taps, shower heads and bathroom tiles is the most common sign. This is limescale, left behind when hard water dries.',
      ]),
      section('2. Soap and shampoo do not lather', 3, [
        'Calcium and magnesium react with soap and stop it from foaming properly. You end up using more soap, shampoo and detergent than you should need.',
      ]),
      section('3. Dry skin and rough hair', 3, [
        'Soap residue left by hard water can make skin feel tight and itchy and leave hair dull, rough and prone to breakage. Many people notice the difference within days of moving to a new city or flat.',
      ]),
      section('4. Spots on utensils and glasses', 3, [
        'If steel vessels and glasses come out of the wash with white spots or a cloudy film, minerals in the water are drying on the surface.',
      ]),
      section('5. Faded, stiff clothes', 3, [
        'Hard water makes detergent less effective. Clothes can feel rough, whites turn greyish and colours fade faster.',
      ]),
      section('6. Weak flow from shower heads', 3, [
        'Scale slowly builds up inside shower heads, aerators and pipes. Over time the holes get blocked and water pressure drops.',
      ]),
      section('7. Geyser and washing machine trouble', 3, [
        'Scale coats the heating element of a geyser, so it takes longer to heat water and uses more electricity. Washing machines and dishwashers suffer in the same way.',
      ]),
      section('How to test your water', 2, [
        'A home test kit is the quickest way to confirm. A TDS meter shows the total dissolved solids in your water, and a hardness test shows how much calcium and magnesium is present. TDS alone does not confirm hardness, so it helps to check both.',
        'If you are not sure how to read the results, you can request a free water test from Ecozynth and our team will explain what your water needs.',
      ]),
      section('What to do next', 2, [
        'For mild hardness, a good shower filter and tap filter can make a clear difference to skin and hair. For very hard water, or if you want to protect the whole home, a water softener is the more complete fix. Appliance filters for geysers and washing machines add a further layer of protection.',
      ]),
    ],
    relatedProductSlugs: ['shower-pure-15', 'tds-hardness-tester'],
    tags: ['Hard water', 'Water test', 'Skin & hair', 'Home'],
  },
  {
    slug: 'how-much-does-rooftop-solar-cost',
    title: 'How much does rooftop solar cost in India?',
    category: 'Solar Basics',
    date: '2026-10-15',
    readTime: '7 min read',
    excerpt:
      'What decides the price of a rooftop solar system, how the PM Surya Ghar subsidy works, and how to think about payback and upkeep.',
    sections: [
      section('What decides the cost', 2, [
        'Rooftop solar is priced by system size, measured in kilowatts (kW). A bigger system costs more in total, but the cost per kW usually comes down as size goes up.',
        'The final price depends on the panels and inverter you choose, the type of mounting structure your roof needs, cable lengths, whether you add a battery, and local installation and approval charges. This is why a site survey matters before a final quote.',
        'A simple way to start is our solar calculator. Enter your monthly bill and it suggests a system size along with an indicative cost and subsidy.',
      ]),
      section('Subsidy and net cost', 2, [
        'Homes that install on-grid rooftop solar can apply for central government support under the PM Surya Ghar: Muft Bijli Yojana. At the time of writing, the subsidy is ₹30,000 per kW for the first 2 kW and ₹18,000 for the third kW, up to a maximum of ₹78,000. Some states offer extra support on top of this. The table below shows approximate figures for common home sizes.',
        'The subsidy is paid to your bank account after the system is installed, inspected and commissioned. Rates and rules can change, so always check the latest details on the official national portal or ask our team.',
      ]),
      section('Applying for PM Surya Ghar', 3, [
        'In short: register on the national portal with your electricity connection details, apply for rooftop solar, get feasibility approval from your DISCOM (BESCOM in Bengaluru), install the system through an eligible vendor, apply for net metering, and submit your bank details once the system is commissioned. Ecozynth helps customers with the paperwork at every step.',
      ]),
      section('On-grid vs hybrid', 3, [
        'An on-grid system works with the electricity grid and is the most affordable option. It switches off during a power cut for safety, so it does not give backup.',
        'A hybrid system adds a battery, so essential loads keep running during power cuts. It costs more because of the battery and a hybrid inverter, but it suits areas with frequent outages.',
      ]),
      section('Payback period', 2, [
        'Your payback period is the time it takes for savings on your electricity bill to cover the net cost of the system. It depends on how much power you use during the day, your tariff, how much sunlight your roof gets and the subsidy you receive.',
        'Homes with higher bills and a shadow-free roof usually recover their cost faster. Panels typically carry long performance warranties, so savings continue for many years after payback.',
      ]),
      section('Running costs and maintenance', 2, [
        'Rooftop solar needs very little upkeep. Clean the panels with plain water and a soft cloth or mop when dust builds up, ideally in the early morning. Avoid harsh chemicals and high-pressure jets.',
        'Check the inverter display or app now and then to make sure generation looks normal, keep the area around the panels free of new shade, and book a periodic check of wiring and earthing by a trained technician.',
      ]),
    ],
    relatedProductSlugs: ['home-on-grid-3kw-kit', 'hybrid-3kw-battery-kit'],
    tags: ['Rooftop solar', 'Cost', 'Subsidy', 'Savings'],
  },
  {
    slug: 'shower-filter-buying-guide',
    title: 'Shower filter buying guide',
    category: 'How-to',
    date: '2026-09-30',
    readTime: '4 min read',
    excerpt:
      'How shower filters work, how they differ from a water softener, how to fit one and when to change the cartridge.',
    sections: [
      section('What a shower filter does', 2, [
        'A shower filter fits between your shower arm and shower head. It reduces chlorine, sediment and some other impurities in the water that touches your skin and hair every day.',
        'Many people notice softer-feeling hair, less dryness and less itching after switching. It is one of the simplest upgrades you can make in a bathroom.',
      ]),
      section('Stages explained', 2, [
        'Filters are often described by the number of stages, which means the number of different filter media inside. Common media include sediment layers, activated carbon, KDF and vitamin C. Each one targets something different, such as dirt, chlorine or odour.',
        'More stages is not automatically better. Look at what the media actually remove and pick a filter that matches the problems in your water.',
      ]),
      section('Shower filter or water softener?', 2, [
        'A shower filter mainly improves water quality at one outlet. It can help with chlorine and some hardness effects, but it does not remove large amounts of calcium and magnesium.',
        'A water softener uses ion exchange to remove hardness minerals from all the water entering your home or bathroom. If you see heavy scaling on taps and tiles, a softener is the better long-term choice. Many homes use both: a softener for the whole house and a shower filter for extra care.',
      ]),
      section('Fitting and connection size', 2, [
        'Most Indian shower arms use a standard half-inch thread, and most shower filters fit them with no tools. If your fitting is different, an adapter kit solves the problem. Wrap thread tape on the joint to stop leaks.',
      ]),
      section('When to replace the cartridge', 3, [
        'Every cartridge has a limited life, usually stated in months or litres. Replace it on time, or sooner if the water flow drops or the old symptoms return. Hard water and a large family both shorten cartridge life.',
      ]),
    ],
    relatedProductSlugs: ['shower-pure-15', 'shower-pure-max', 'ez-soft-compact-softener'],
    tags: ['Shower filter', 'Hard water', 'Skin & hair', 'Buying guide'],
  },
  {
    slug: 'net-metering-explained',
    title: 'Net metering explained in plain words',
    category: 'Solar Basics',
    date: '2026-09-12',
    readTime: '6 min read',
    excerpt:
      'Net metering lets your rooftop solar send extra power to the grid and reduce your bill. Here is how it works and how to apply.',
    sections: [
      section('How net metering works', 2, [
        'With rooftop solar, your panels produce power during the day. Your home uses it first. When the panels produce more than you need, the extra power flows out to the grid.',
        'A net meter is a two-way meter that records both the units you take from the grid and the units you send to it. At the end of the billing cycle, you pay only for the difference. If you exported more than you used, the extra units are carried forward or settled as per your state rules.',
      ]),
      section('Net metering vs gross metering', 3, [
        'In net metering, your solar power first runs your home and only the surplus is exported. In gross metering, all the solar power is exported and you are paid a fixed rate, while you buy your own power at the normal tariff. Most homes use net metering.',
      ]),
      section('Applying with BESCOM', 2, [
        'Net metering is approved by your electricity distribution company (DISCOM), which is BESCOM in Bengaluru and much of Karnataka. You or your installer submit an application with your connection details and system size. The DISCOM checks feasibility, and after installation it inspects the system and fits the net meter.',
        'For homes applying under PM Surya Ghar, the net metering request is part of the same online process. Ecozynth handles the paperwork and follows up with BESCOM on your behalf.',
      ]),
      section('Common questions', 3, [
        'Will my solar work during a power cut? An on-grid system switches off when the grid fails, for the safety of line workers. If you need backup, choose a hybrid system with a battery.',
        'How big can my system be? This is usually linked to your sanctioned load and your state rules. Our team will check this during the site survey.',
        'What happens to extra units at the end of the year? It depends on your state regulations. Some states pay for surplus units at a set rate, while others carry them forward or let them lapse.',
      ]),
    ],
    relatedProductSlugs: ['home-on-grid-5kw-kit', 'on-grid-inverter-5kw'],
    tags: ['Net metering', 'On-grid', 'Rooftop solar', 'Savings'],
  },
  {
    slug: 'save-on-electricity-bills',
    title: '10 ways to cut your electricity bill',
    category: 'Savings',
    date: '2026-08-21',
    readTime: '5 min read',
    excerpt:
      'Small habits and smart upgrades that lower your monthly bill, plus how to tell if rooftop solar makes sense for your home.',
    sections: [
      section('Quick wins', 2, [
        '1. Switch to LED lighting. LEDs use far less power than old tube lights and bulbs and last much longer.',
        '2. Turn appliances off at the switch. TVs, set-top boxes, chargers and microwaves draw power on standby.',
        '3. Use natural light and ventilation during the day wherever you can.',
        '4. Choose star-rated appliances. When you replace a fridge, AC or fan, a higher star rating means lower running costs.',
      ]),
      section('Appliance habits', 3, [
        '5. Set the AC to around 24°C and keep doors and windows closed. Every degree lower makes the compressor work harder.',
        '6. Clean AC filters regularly so the unit does not have to strain.',
        '7. Use a timer on the geyser and do not leave it on all day. Removing scale from the heating element also helps it heat faster.',
        '8. Run washing machines and dishwashers with full loads, and use cold-water cycles when possible.',
        '9. Keep the fridge away from walls and direct sunlight, and check that the door seal closes tightly.',
      ]),
      section('When solar makes sense', 2, [
        '10. Generate your own power. If your monthly bill is consistently high, rooftop solar is the most effective way to cut it for the long term.',
        'Solar works best when you have a shadow-free roof that you own or control, good sunlight for most of the year, and most of your usage during the daytime. With net metering, power you do not use is sent to the grid and adjusted in your bill.',
        'Try our solar calculator for a quick estimate, or book a free site survey and our team will recommend the right system size for you.',
      ]),
    ],
    relatedProductSlugs: ['home-on-grid-3kw-kit', 'mono-perc-panel-540wp'],
    tags: ['Electricity bill', 'Savings', 'Energy tips', 'Solar'],
  },
  {
    slug: 'protect-appliances-from-scaling',
    title: 'Protect your geyser and washing machine from scaling',
    category: 'Hard Water',
    date: '2026-08-02',
    readTime: '4 min read',
    excerpt:
      'Hard water leaves scale inside geysers and washing machines. Learn why it happens and how to keep your appliances running longer.',
    sections: [
      section('Why scaling happens', 2, [
        'When hard water is heated, calcium and magnesium come out of the water and stick to hot surfaces as a hard white layer called scale.',
        'In a geyser, scale coats the heating element, so it takes longer to heat water and uses more electricity. In a washing machine, scale builds up on the drum, heater and inlet valves and can lead to breakdowns.',
      ]),
      section('Appliance filters', 2, [
        'An anti-scale filter fits on the inlet pipe of a geyser or washing machine. Most compact anti-scale filters use a food-grade polyphosphate media that keeps hardness minerals from sticking to hot surfaces.',
        'They are small, need no electricity and are easy to fit. For very hard water, pairing them with a whole-house softener gives the best protection.',
      ]),
      section('Maintenance checklist', 3, [
        'Replace the anti-scale media or cartridge on the schedule given by the maker. Clean the washing machine inlet filter and run an empty hot cycle now and then. Have your geyser descaled and serviced periodically. Clean tap aerators and shower heads with a mild vinegar solution when scale appears.',
      ]),
    ],
    relatedProductSlugs: ['wash-guard-washing-machine-filter', 'geyser-guard'],
    tags: ['Scaling', 'Geyser', 'Washing machine', 'Hard water'],
  },
]

/**
 * Searches used to show real shop products under each article ("Products in this article").
 * The first match for each search is shown. Works with admin products and the preview products.
 */
export const blogProductSearch: Record<string, string[]> = {
  'signs-your-home-has-hard-water': ['softener', 'conditioner', 'shower filter'],
  'how-much-does-rooftop-solar-cost': ['3kw on grid', '5kw on grid', '5kw hybrid'],
  'shower-filter-buying-guide': ['shower filter', 'shower head', 'refill cartridge'],
  'net-metering-explained': ['3kw on grid', '5kw on grid', 'acdb'],
  'save-on-electricity-bills': ['3kw on grid', '5kw hybrid', '5kw on grid'],
  'protect-appliances-from-scaling': ['conditioner', 'softener', 'tap filter'],
}

export const getBlogPost = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug)

/** Which division an article belongs to, from its category. */
export const blogDivision = (post: Pick<BlogPost, 'category'>): 'solar' | 'aqua' =>
  /solar|saving/i.test(post.category) ? 'solar' : 'aqua'
