import {
  COMPANY,
  CONTACT,
  COD_MAX_ORDER_TOTAL,
  DELIVERY_DAYS,
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '@/demo/config'
import { formatINR } from '@/demo/format'
import { policySlugs } from '@/demo/routes'

/* ------------------------------------------------------------------ */
/* Policy values not held in config.ts                                 */
/* ------------------------------------------------------------------ */

// PLACEHOLDER: confirm with Ecozynth
export const POLICY_LAST_UPDATED = '1 Nov 2026'

// PLACEHOLDER: confirm with Ecozynth
/** Days after delivery in which unused Aqua products can be returned. */
export const AQUA_RETURN_WINDOW_DAYS = 7

// PLACEHOLDER: confirm with Ecozynth
/** Hours after delivery in which damaged, defective or wrong items must be reported. */
export const DAMAGE_REPORT_WINDOW_HOURS = 48

// PLACEHOLDER: confirm with Ecozynth
/** Business days to process a refund once a return is approved. */
export const REFUND_PROCESSING_DAYS = { min: 5, max: 7 }

// PLACEHOLDER: confirm with Ecozynth
/** Business days to dispatch an in-stock Aqua order. */
export const DISPATCH_BUSINESS_DAYS = { min: 1, max: 2 }

// PLACEHOLDER: confirm with Ecozynth
/** Deduction on solar orders cancelled after material has been dispatched, before installation. */
export const SOLAR_CANCELLATION_FEE_PERCENT = 10

// PLACEHOLDER: confirm with Ecozynth
/** Ecozynth warranty on water softeners, filter housings and testers. */
export const AQUA_WARRANTY_MONTHS = 12

// PLACEHOLDER: confirm with Ecozynth
/** Ecozynth workmanship warranty on solar installation (wiring, mounting structure, fitting). */
export const SOLAR_WORKMANSHIP_WARRANTY_YEARS = 5

// PLACEHOLDER: confirm with Ecozynth
/** Days after delivery or installation in which a product should be registered for warranty. */
export const WARRANTY_REGISTRATION_DAYS = 30

// PLACEHOLDER: confirm with Ecozynth
/** Grievance handling timelines (acknowledgement and resolution). */
export const GRIEVANCE_ACK_HOURS = 48
export const GRIEVANCE_RESOLUTION_DAYS = 30

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type PolicySlug = (typeof policySlugs)[number]['slug']

export type PolicySection = {
  title: string
  paragraphs: string[]
}

export type PolicyContent = {
  /** One-line summary shown under the title. */
  summary: string
  sections: PolicySection[]
}

/* ------------------------------------------------------------------ */
/* Shared strings                                                      */
/* ------------------------------------------------------------------ */

/** "email … or call …", for use mid-sentence. */
const contactUs = `email ${CONTACT.email} or call ${CONTACT.phoneDisplay} (${CONTACT.hours})`
const contactLine = `Email ${CONTACT.email} or call ${CONTACT.phoneDisplay} (${CONTACT.hours}).`
const refundDays = `${REFUND_PROCESSING_DAYS.min}–${REFUND_PROCESSING_DAYS.max} business days`
const dispatchDays = `${DISPATCH_BUSINESS_DAYS.min}–${DISPATCH_BUSINESS_DAYS.max} business days`
const standardDays = `${DELIVERY_DAYS.standard.min}–${DELIVERY_DAYS.standard.max} business days`
const expressDays = `${DELIVERY_DAYS.express.min}–${DELIVERY_DAYS.express.max} business days`

/* ------------------------------------------------------------------ */
/* Policy content                                                      */
/* ------------------------------------------------------------------ */

export const policies: Record<PolicySlug, PolicyContent> = {
  'privacy-policy': {
    summary: 'How Ecozynth collects, uses and protects your personal data.',
    sections: [
      {
        title: 'Introduction',
        paragraphs: [
          `This Privacy Policy explains how ${COMPANY.legalName} ("Ecozynth", "we", "us") handles personal data when you visit our website, buy Aqua products, request a solar quote or site survey, book a water test, or contact us.`,
          'We process personal data in line with the Digital Personal Data Protection Act, 2023 and other applicable Indian laws. By using our website or services, you agree to the practices described here.',
        ],
      },
      {
        title: 'Information we collect',
        paragraphs: [
          'Details you give us: your name, mobile number, email address, billing and delivery address, pincode, and GST number (for business purchases).',
          'For solar enquiries and installations: property type, roof area, electricity bill or consumption details, DISCOM consumer number, and site photographs taken during the survey. For water tests: your water source and test results.',
          'Order and account details: products ordered, payments (status and reference only, we do not store full card or UPI details), warranty registrations and service requests.',
          'Technical data collected automatically: IP address, device and browser type, pages visited and cookie identifiers.',
        ],
      },
      {
        title: 'How we use your information',
        paragraphs: [
          'To process and deliver orders, collect payment, issue GST invoices, and send order, shipping and delivery updates by SMS, email or WhatsApp.',
          'To prepare solar quotes, schedule site surveys and installations, and assist with net-metering and subsidy applications where you ask us to.',
          'To register warranties, handle returns, refunds and service requests, and respond to your questions.',
          'To improve our website and products, prevent fraud, and meet legal, tax and accounting obligations. We send marketing messages only with your consent, and you can opt out at any time.',
        ],
      },
      {
        title: 'How we use your details from forms, chat and WhatsApp',
        paragraphs: [
          '[Draft: for legal review] When you fill in a form, chat with our website assistant or message us on WhatsApp, we save your name, mobile number and the answers you give (for example your electricity bill, roof type, water problem or preferred visit date). We use them only to answer your request: to call or WhatsApp you, prepare an estimate or quote, and book a survey, water test or service visit.',
          'We ask for your consent before saving these details. We do not store your full IP address: we keep only a scrambled (hashed) version to block spam. Our team can see your request in our admin system. You can ask us to correct or delete your details at any time by calling or writing to us.',
        ],
      },
      {
        title: 'Sharing with partners',
        paragraphs: [
          'We share only the data needed for a specific purpose with: payment gateways and banks (to process payments and refunds), courier and logistics partners (to deliver orders), installation and service partners (to survey, install and service solar systems and Aqua products), and IT, hosting and messaging providers who work on our behalf.',
          'For solar installations, we may share required details with your electricity distribution company (DISCOM) or government portals for net-metering and subsidy applications, only when you ask us to apply on your behalf.',
          'We may disclose data where required by law, court order or a government authority. We do not sell your personal data.',
        ],
      },
      {
        title: 'Cookies',
        paragraphs: [
          'We use essential cookies to keep your cart and sign-in working, and analytics cookies to understand how the website is used. You can block or delete cookies in your browser settings, but some features (such as the cart) may stop working.',
        ],
      },
      {
        title: 'Data security and retention',
        paragraphs: [
          'We use reasonable security safeguards, including encrypted connections (HTTPS), access controls and trusted service providers, to protect your data. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.',
          'We keep personal data only as long as needed for the purposes above, or as required by law (for example, tax and invoice records), and then delete or anonymise it.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'Under the Digital Personal Data Protection Act, 2023, you may ask to access a summary of your personal data, correct or update it, have it erased where it is no longer needed, withdraw consent, and nominate another person to exercise these rights on your behalf.',
          `To make a request, ${contactUs}. We may need to verify your identity before acting on a request.`,
        ],
      },
      {
        title: 'Grievance officer and contact',
        paragraphs: [
          `If you have a concern about how your data is handled, write to our Grievance Officer at ${CONTACT.email}. We will acknowledge your complaint within ${GRIEVANCE_ACK_HOURS} hours and aim to resolve it within ${GRIEVANCE_RESOLUTION_DAYS} days.`,
          `Postal address: ${CONTACT.address}.`,
          'We may update this policy from time to time. The "Last updated" date at the top shows when it was last changed.',
        ],
      },
    ],
  },

  'terms-and-conditions': {
    summary: 'The terms that apply when you use our website or buy from Ecozynth.',
    sections: [
      {
        title: 'Acceptance of terms',
        paragraphs: [
          `These Terms & Conditions apply to your use of the Ecozynth website and to all purchases of Aqua products and Solar systems made through it, by phone or through our team. The website is operated by ${COMPANY.legalName}, Bengaluru. By using the website or placing an order, you agree to these terms and to our Privacy, Shipping, Refund and Warranty policies.`,
        ],
      },
      {
        title: 'Use of the website',
        paragraphs: [
          'You must be at least 18 years old, or use the website under the supervision of a parent or guardian. You agree to give accurate information and to keep your account and OTP secure.',
          'You must not misuse the website, attempt to gain unauthorised access, or copy its content, images or brand for commercial use without our written permission.',
        ],
      },
      {
        title: 'Products, pricing and GST',
        paragraphs: [
          'All prices are in Indian Rupees (INR) and include GST unless stated otherwise. Shipping charges, where applicable, are shown at checkout before you pay.',
          'We try to show product details, images and prices accurately. If we find a pricing or listing error, we may cancel the affected order and refund any amount paid in full.',
          'Offers and coupon codes are subject to their own conditions, cannot be combined unless stated, and may be withdrawn at any time.',
        ],
      },
      {
        title: 'Orders and payment',
        paragraphs: [
          'An order is confirmed only when we send an order confirmation. We may decline or cancel an order for stock, serviceability, payment or suspected fraud reasons; any amount paid will be refunded.',
          `We accept online payments through our payment partners. Cash on Delivery (COD) is available on eligible orders up to ${formatINR(COD_MAX_ORDER_TOTAL)}, at serviceable pincodes.`,
          'For business purchases, please enter your GST number at checkout so that it appears on your invoice. It cannot be added after the invoice is issued.',
        ],
      },
      {
        title: 'Solar quotes, surveys and installation',
        paragraphs: [
          'Solar savings, system size, subsidy and price shown on the website or calculator are estimates only. Your final quote is confirmed after a site survey that checks roof area, shading, structure and electrical connection.',
          'Installation timelines depend on site readiness, material availability, weather and approvals from your electricity distribution company (DISCOM). Net-metering and government subsidy are approved and paid by the respective authorities; we can help with the application, but we do not control their timelines or approval.',
          'You are responsible for giving safe access to the site and obtaining any permissions needed from your housing society or building owner.',
        ],
      },
      {
        title: 'Limitation of liability',
        paragraphs: [
          'To the extent permitted by law, Ecozynth is not liable for indirect or consequential losses, such as loss of income, savings or data. Our total liability for any order is limited to the amount you paid for that order.',
          'Nothing in these terms limits your rights under the Consumer Protection Act, 2019 or any other law that cannot be excluded by agreement.',
        ],
      },
      {
        title: 'Governing law and disputes',
        paragraphs: [
          'These terms are governed by the laws of India. We will first try to resolve any dispute amicably through our customer support. If it cannot be resolved, courts at Bengaluru, Karnataka will have jurisdiction, subject to your rights to approach a consumer commission.',
        ],
      },
      {
        title: 'Contact us',
        paragraphs: [`For questions about these terms: ${contactLine}`, `Address: ${CONTACT.address}.`],
      },
    ],
  },

  'shipping-policy': {
    summary: 'Dispatch times, delivery estimates and shipping charges for orders across India.',
    sections: [
      {
        title: 'Where we deliver',
        paragraphs: [
          'We deliver Aqua products to serviceable pincodes across India. Enter your pincode on the product page or at checkout to check delivery availability and the estimated delivery date.',
          'Solar systems are delivered to your site by our team or logistics partners as part of the installation schedule agreed in your quote.',
        ],
      },
      {
        title: 'Dispatch and delivery times',
        paragraphs: [
          `In-stock Aqua orders are usually dispatched within ${dispatchDays} of order confirmation. Orders placed on Sundays or public holidays are processed on the next business day.`,
          `Standard delivery takes ${standardDays} after dispatch. Express delivery, where available, takes ${expressDays}. Remote areas may take longer.`,
          'Delivery dates are estimates and can be affected by weather, strikes, festivals or courier delays. We will keep you updated if your order is delayed.',
        ],
      },
      {
        title: 'Shipping charges',
        paragraphs: [
          `Standard shipping is free on orders of ${formatINR(FREE_SHIPPING_THRESHOLD)} or more (after discounts). Below that, a standard shipping fee of ${formatINR(STANDARD_SHIPPING_FEE)} applies.`,
          `Express delivery costs an extra ${formatINR(EXPRESS_SHIPPING_FEE)} and is offered only at selected pincodes.`,
          `Cash on Delivery is available on orders up to ${formatINR(COD_MAX_ORDER_TOTAL)}. Delivery and installation charges for solar systems are included in, or listed separately on, your solar quote.`,
        ],
      },
      {
        title: 'Order tracking',
        paragraphs: [
          'Once your order is shipped, we send a tracking link by SMS, email or WhatsApp. You can also track it from the Track Order page or your account using your order number.',
        ],
      },
      {
        title: 'Receiving your order',
        paragraphs: [
          `Please check the package at delivery. If the outer box is damaged or tampered with, note it with the courier and contact us within ${DAMAGE_REPORT_WINDOW_HOURS} hours with photos or an unboxing video.`,
          'If a delivery attempt fails because the address is incorrect or nobody is available, the courier will usually try again. Orders returned to us after failed attempts may be re-shipped at extra cost or refunded, less shipping charges.',
        ],
      },
      {
        title: 'Contact us',
        paragraphs: [`For delivery questions: ${contactLine}`],
      },
    ],
  },

  'refund-policy': {
    summary: 'Returns, cancellations and refunds for Aqua products and Solar orders.',
    sections: [
      {
        title: 'Returns for Aqua products',
        paragraphs: [
          `Unused Aqua products can be returned within ${AQUA_RETURN_WINDOW_DAYS} days of delivery. They must be in original condition and packaging, with all accessories, manuals and the invoice.`,
          'For hygiene and safety reasons, we cannot accept returns of products that have been installed or used, opened replacement cartridges and filter media, or items marked as non-returnable on the product page.',
          `To request a return, ${contactUs}. Share your order number and the reason for return. We will arrange a pickup where available, or share self-ship instructions.`,
        ],
      },
      {
        title: 'Damaged, defective or wrong items',
        paragraphs: [
          `If you receive a damaged, defective or wrong item, contact us within ${DAMAGE_REPORT_WINDOW_HOURS} hours of delivery with your order number and photos or an unboxing video.`,
          'After verification, we will send a free replacement or give a full refund, including any shipping charges you paid.',
        ],
      },
      {
        title: 'Cancelling an Aqua order',
        paragraphs: [
          'You can cancel an Aqua order free of charge before it is dispatched, from your account or by contacting us. Once dispatched, the order cannot be cancelled, but you can return it under the return policy above.',
        ],
      },
      {
        title: 'Cancelling a Solar order',
        paragraphs: [
          'Solar quotes and site surveys are free of obligation until you confirm the order and pay the advance.',
          'If you cancel a confirmed solar order before material is dispatched, we will refund the advance in full, less any charges for net-metering or other applications already filed on your behalf (shown on your quote).',
          `If you cancel after material is dispatched but before installation, we will refund the amount paid less a ${SOLAR_CANCELLATION_FEE_PERCENT}% cancellation fee to cover logistics and restocking. Orders cannot be cancelled once installation has started; any issues after installation are handled under our Warranty Policy.`,
        ],
      },
      {
        title: 'Refund timelines and method',
        paragraphs: [
          `Once your return is received and approved, or your cancellation is confirmed, we process the refund within ${refundDays}.`,
          'Refunds for online payments go back to the original payment method (card, UPI, net banking or wallet). Your bank may take a few more days to show the credit.',
          'For Cash on Delivery orders, refunds are made by bank transfer (NEFT/IMPS) or UPI to the account details you share with us.',
          'Shipping charges are refunded only when the item was damaged, defective or wrong. For other returns, the original shipping fee (if any) is not refunded.',
        ],
      },
      {
        title: 'Contact us',
        paragraphs: [`For returns and refunds: ${contactLine}`],
      },
    ],
  },

  'warranty-policy': {
    summary: 'What our warranty covers, and how to register and claim it.',
    sections: [
      {
        title: 'Registering your warranty',
        paragraphs: [
          `Register your product within ${WARRANTY_REGISTRATION_DAYS} days of delivery or installation, on our Warranty Registration page or by contacting us. You will need your order number or invoice and the product serial number, where there is one.`,
          'Keep your invoice safe. The warranty period starts from the date of delivery (Aqua) or the date of installation (Solar), as shown on your invoice or installation report.',
        ],
      },
      {
        title: 'Aqua products',
        paragraphs: [
          `Water softeners, filter housings and water testers carry a ${AQUA_WARRANTY_MONTHS}-month Ecozynth warranty against manufacturing defects, unless a different period is stated on the product page.`,
          'Replacement cartridges, filter media, resin and salt are consumables. They are covered only for defects present at delivery, not for normal wear or reduced performance over time.',
        ],
      },
      {
        title: 'Solar systems',
        paragraphs: [
          'Solar panels, inverters and batteries are covered by their manufacturer warranties, as stated on the product page, datasheet and your quote. For example, panel performance warranties and inverter warranties vary by brand and model. We will help you raise and follow up claims with the manufacturer.',
          `Ecozynth gives a ${SOLAR_WORKMANSHIP_WARRANTY_YEARS}-year workmanship warranty on installations carried out by our team or authorised partners, covering wiring, mounting structure and fitting defects.`,
        ],
      },
      {
        title: 'What is not covered',
        paragraphs: [
          'Damage caused by incorrect installation by someone other than Ecozynth or its authorised partners, misuse, accidents, physical damage, or unauthorised repairs or modifications.',
          'Damage from natural events (floods, lightning, storms), fire, voltage fluctuations, pests, or water quality outside the limits stated in the product manual.',
          'Normal wear and tear, cosmetic damage, consumables, and products whose serial number has been removed or altered.',
        ],
      },
      {
        title: 'How to make a claim',
        paragraphs: [
          `Raise a request on our Service Request page, or ${contactUs}. Share your order number, product details, a description of the problem and photos or a video.`,
          'Our team will troubleshoot with you first. If needed, we will arrange a technician visit or a pickup. Covered parts are repaired or replaced free of charge; we will share a quote before any work that is not covered.',
        ],
      },
      {
        title: 'Contact us',
        paragraphs: [`For warranty and service: ${contactLine}`],
      },
    ],
  },
}

/** Anchor id for a section heading, e.g. "Your rights" → "your-rights". */
export const policySectionId = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
