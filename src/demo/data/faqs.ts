import {
  COD_MAX_ORDER_TOTAL,
  DELIVERY_DAYS,
  EMI_NOTE,
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  SOLAR,
  STANDARD_SHIPPING_FEE,
} from '@/demo/config'
import { formatINR } from '@/demo/format'
import { AQUA_RETURN_WINDOW_DAYS, DAMAGE_REPORT_WINDOW_HOURS } from './policies'
import type { Faq, FaqCategory } from './types'

const { standard, express } = DELIVERY_DAYS
const { perKwFirstTwo, thirdKw, cap } = SOLAR.SUBSIDY

export const faqCategories: FaqCategory[] = [
  'Orders & Shipping',
  'Aqua Products',
  'Solar',
  'Warranty & Service',
  'Payments',
]

export const faqs: Faq[] = [
  {
    id: 'f1',
    category: 'Orders & Shipping',
    question: 'How long does delivery take?',
    answer: `Most Aqua orders arrive in ${standard.min}–${standard.max} working days with standard delivery, or ${express.min}–${express.max} working days with express delivery where available. You can check the estimate for your pincode on the product page. Solar kits are delivered and installed on a date we agree with you after the site survey.`,
  },
  {
    id: 'f2',
    category: 'Orders & Shipping',
    question: 'Is shipping free?',
    answer: `Yes, orders of ${formatINR(FREE_SHIPPING_THRESHOLD)} or more (after any discount) ship free. Below that, standard shipping costs ${formatINR(STANDARD_SHIPPING_FEE)}. Express delivery is an extra ${formatINR(EXPRESS_SHIPPING_FEE)}. Delivery for solar kits is confirmed in your quote.`,
  },
  {
    id: 'f3',
    category: 'Orders & Shipping',
    question: 'How do I track my order?',
    answer:
      'Go to the Track order page and enter your order ID with the phone number or email you used at checkout. If you are logged in, you can also see every order and its status under My account > Orders. We send updates by SMS and email when your order ships.',
  },
  {
    id: 'f19',
    category: 'Orders & Shipping',
    question: 'Can I return a product?',
    answer: `Unused Aqua products can be returned within ${AQUA_RETURN_WINDOW_DAYS} days of delivery, in their original condition and packaging with the invoice. If an item arrives damaged, defective or wrong, contact us within ${DAMAGE_REPORT_WINDOW_HOURS} hours of delivery with photos. Solar systems are made for your site, so they follow the cancellation terms in your quote. See our Refund and returns policy for details.`,
  },
  {
    id: 'f4',
    category: 'Aqua Products',
    question: 'Which filter is right for my home?',
    answer:
      'It depends on your water and what you want to fix. White scale on taps and dry skin or hair usually point to hard water, so a softener helps. A shower filter is a simple fix for bathing water, a tank filter stops sediment before it reaches your taps, and a whole-house filter treats water for the entire home. Not sure? Answer three quick questions in our filter guide, or ask us and we will recommend the right product.',
  },
  {
    id: 'f5',
    category: 'Aqua Products',
    question: 'How often should I change cartridges?',
    answer:
      'Each product page lists the recommended replacement interval. Hard water and heavy use wear cartridges out faster, so change sooner if the flow drops or you notice the water quality slipping. Replacement cartridges are available in the Aqua shop, and our AMC plans can include them.',
  },
  {
    id: 'f6',
    category: 'Aqua Products',
    question: 'Do shower filters reduce hair fall?',
    answer:
      'Hard water and chlorine can leave hair dry and brittle, which can add to breakage. A shower filter reduces chlorine and other impurities, and many customers find their hair and skin feel softer. Hair fall has many causes, though, so we cannot promise a filter will stop it. If it continues, please consult a doctor.',
  },
  {
    id: 'f18',
    category: 'Aqua Products',
    question: 'Does an automatic water softener need salt and electricity?',
    answer:
      'Yes, salt: an automatic softener uses salt to clean (regenerate) its resin, so you top up the salt tank from time to time. How often depends on how hard your water is and how much you use. Most automatic softeners also need a power point near the unit for the control valve. The product page lists what each model needs, and our technician checks the spot during installation.',
  },
  {
    id: 'f7',
    category: 'Solar',
    question: 'How much roof space do I need?',
    answer: `Plan for about ${SOLAR.ROOF_SQFT_PER_KW} sq ft of shadow-free roof for every 1 kW of panels. For example, a 3 kW system needs around ${3 * SOLAR.ROOF_SQFT_PER_KW} sq ft. Use the solar calculator for an estimate based on your bill, and our engineer will confirm the exact layout during the site survey.`,
  },
  {
    id: 'f8',
    category: 'Solar',
    question: 'Is the government subsidy included?',
    answer:
      'Eligible homes can claim a central subsidy under PM Surya Ghar: Muft Bijli Yojana. Kit prices are shown before subsidy; your quote shows the estimated subsidy and your net cost separately. The subsidy is credited to your bank account after installation and inspection, and Ecozynth helps you with the application. Commercial systems are not eligible.',
  },
  {
    id: 'f9',
    category: 'Solar',
    question: 'What happens during the site survey?',
    answer:
      'An Ecozynth engineer visits your property to check the roof size, direction and shading, your electrical load and your meter. Based on this, we recommend the right system size and share a detailed quote. There is no obligation to buy.',
  },
  {
    id: 'f16',
    category: 'Solar',
    question: 'How much subsidy can I get?',
    answer: `Under PM Surya Ghar: Muft Bijli Yojana, eligible homes get ${formatINR(perKwFirstTwo)} per kW for the first 2 kW and ${formatINR(thirdKw)} for the 3rd kW, up to ${formatINR(cap)} in total. So a 1 kW system gets ${formatINR(perKwFirstTwo)}, a 2 kW system ${formatINR(perKwFirstTwo * 2)}, and a system of 3 kW or more ${formatINR(cap)}. See our Solar subsidy page for how to apply.`,
  },
  {
    id: 'f17',
    category: 'Solar',
    question: 'Do you handle BESCOM approval and net metering?',
    answer:
      'Yes. We prepare and file the net-metering application with BESCOM, submit the documents and coordinate the inspection and meter change. How long approval takes depends on BESCOM, and we keep you updated at every step.',
  },
  {
    id: 'f10',
    category: 'Warranty & Service',
    question: 'How do I register my warranty?',
    answer:
      'Products bought from Ecozynth are registered for warranty automatically. If you bought elsewhere, send us your invoice and the product serial number on WhatsApp or through the Contact page and we will register it for you. Your warranties appear under My account > Warranties.',
  },
  {
    id: 'f11',
    category: 'Warranty & Service',
    question: 'What does the AMC cover?',
    answer:
      'An Annual Maintenance Contract (AMC) covers periodic service visits, cleaning and performance checks, and priority support when you need help. Higher plans also include replacement cartridges or parts. See the Aqua service and Solar service pages for the plans.',
  },
  {
    id: 'f12',
    category: 'Warranty & Service',
    question: 'How do I book a service visit?',
    answer:
      'Use the Aqua service or Solar service page to choose the type of visit (installation, repair, AMC, cartridge replacement or solar maintenance), pick a preferred date and describe the issue. Our team will call you to confirm the slot. You can follow your requests under My account > Service requests.',
  },
  {
    id: 'f13',
    category: 'Payments',
    question: 'Which payment methods do you accept?',
    answer:
      'You can pay by UPI, credit or debit card, or net banking. Cash on delivery is available for eligible Aqua orders, and easy EMI options are available for solar systems. Ask us for details.',
  },
  {
    id: 'f14',
    category: 'Payments',
    question: 'Is cash on delivery available?',
    answer: `Yes, for Aqua orders up to ${formatINR(COD_MAX_ORDER_TOTAL)} delivered to serviceable pincodes. Cash on delivery is not available for solar kits or for orders above this amount.`,
  },
  {
    id: 'f15',
    category: 'Payments',
    question: 'Can I pay for solar kits in EMIs?',
    answer: `Yes. ${EMI_NOTE} Our solar advisor will share the options available for your system during the site survey. Final terms and eligibility are confirmed by the lender when you apply.`,
  },
]
