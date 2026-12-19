import {
  COD_MAX_ORDER_TOTAL,
  DELIVERY_DAYS,
  EMI_TENURES_MONTHS,
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  SOLAR,
  STANDARD_SHIPPING_FEE,
} from '@/demo/config'
import { formatINR } from '@/demo/format'
import type { Faq, FaqCategory } from './types'

const { standard, express } = DELIVERY_DAYS
const tenures = EMI_TENURES_MONTHS.join(', ').replace(/, (\d+)$/, ' or $1')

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
    id: 'f4',
    category: 'Aqua Products',
    question: 'Which filter is right for my home?',
    answer:
      'It depends on your water and what you want to fix. White scale on taps and dry skin or hair usually point to hard water, so a softener helps. A shower filter is a simple fix for bathing water, a tank filter stops sediment before it reaches your taps, and a whole-house filter treats water for the entire home. Not sure? Read our filter guide or request a water test and we will recommend the right product.',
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
    id: 'f10',
    category: 'Warranty & Service',
    question: 'How do I register my warranty?',
    answer:
      'Open the Warranty registration page, choose your product and enter the serial number, purchase date and your contact details. Upload a copy of your invoice to speed things up. Once registered, your warranty appears under My account > Warranties.',
  },
  {
    id: 'f11',
    category: 'Warranty & Service',
    question: 'What does the AMC cover?',
    answer:
      'An Annual Maintenance Contract (AMC) covers periodic service visits, cleaning and performance checks, and priority support when you need help. Higher plans also include replacement cartridges or parts. See the Service request page for the plans.',
  },
  {
    id: 'f12',
    category: 'Warranty & Service',
    question: 'How do I book a service visit?',
    answer:
      'Use the Service request page to choose the type of visit (installation, repair, AMC, cartridge replacement or solar maintenance), pick a preferred date and describe the issue. Our team will call you to confirm the slot. You can follow your requests under My account > Service requests.',
  },
  {
    id: 'f13',
    category: 'Payments',
    question: 'Which payment methods do you accept?',
    answer:
      'You can pay by UPI, credit or debit card, or net banking. Cash on delivery is available for eligible Aqua orders, and solar kits can be paid in EMIs.',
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
    answer: `Yes. We offer zero-cost EMI, or you can pay 20% upfront and the rest in EMIs. Every solar product page shows an EMI estimate for ${tenures} months so you can see the monthly cost. The final rate and eligibility are confirmed by the lender when you apply.`,
  },
]
