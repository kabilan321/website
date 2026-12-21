import type { Testimonial } from './types'

/**
 * PREVIEW ONLY: sample reviews with stock photos (public/images/testimonials) to show the
 * layout. Replace with real customer reviews and photos, with their permission, before launch.
 */
export const testimonials: Testimonial[] = [
  {
    id: 's1',
    name: 'Prakash Rao',
    division: 'solar',
    rating: 5,
    product: '5 kW on-grid rooftop solar',
    photo: '/images/testimonials/solar-1.jpg',
    quote:
      'Our BESCOM bill used to be around ₹4,500 a month. Now it is mostly the fixed charges. The team handled the net meter and the subsidy forms for us.',
  },
  {
    id: 's2',
    name: 'Deepa Nair',
    division: 'solar',
    rating: 5,
    product: '3 kW on-grid rooftop solar',
    photo: '/images/testimonials/solar-2.jpg',
    quote:
      'From the site survey to switching on took about three weeks. The installers kept the terrace clean and showed us how to read the app before they left.',
  },
  {
    id: 's3',
    name: 'Venkatesh Murthy',
    division: 'solar',
    rating: 4,
    product: '5 kW hybrid solar with battery',
    photo: '/images/testimonials/solar-3.jpg',
    quote:
      'Power cuts do not bother us any more. The battery runs the fridge, fans and lights. Neat work, only the subsidy took a few weeks longer than we expected.',
  },
  {
    id: 'a1',
    name: 'Sneha Kulkarni',
    division: 'aqua',
    rating: 5,
    product: 'Automatic water softener',
    photo: '/images/testimonials/aqua-1.jpg',
    quote:
      'We use borewell water and every tap had white scaling. Two months after the softener, the bathroom fittings stay clean and my hair feels much softer.',
  },
  {
    id: 'a2',
    name: 'Arjun Reddy',
    division: 'aqua',
    rating: 5,
    product: 'Shower head filter',
    photo: '/images/testimonials/aqua-2.jpg',
    quote:
      'Delivered in two days and I fitted it myself with the installation video. The water feels noticeably softer in the shower.',
  },
  {
    id: 'a3',
    name: 'Kamala Iyer',
    division: 'aqua',
    rating: 4,
    product: 'Whole-house water conditioner',
    photo: '/images/testimonials/aqua-3.jpg',
    quote:
      'The technician tested our water first and suggested the right model. Good product. I only wish the service reminder also came on WhatsApp.',
  },
]
