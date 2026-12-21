# Policy values still to confirm

The "Draft for review" box is hidden from customers. These values are used in the policy pages
(`/policies/...`) and are still placeholders. Change them in the file shown; every page updates.

## src/demo/data/policies.ts

| Value | Current placeholder | Used in |
|---|---|---|
| `POLICY_LAST_UPDATED` | 1 Nov 2026 | All policies ("Last updated") |
| `AQUA_RETURN_WINDOW_DAYS` | 7 days | Refund and returns |
| `DAMAGE_REPORT_WINDOW_HOURS` | 48 hours | Refund and returns, shipping |
| `REFUND_PROCESSING_DAYS` | 5–7 business days | Refund and returns |
| `DISPATCH_BUSINESS_DAYS` | 1–2 business days | Shipping |
| `SOLAR_CANCELLATION_FEE_PERCENT` | 10% | Cancellation / refund |
| `SOLAR_WORKMANSHIP_WARRANTY_YEARS` | 5 years | Warranty |
| `WARRANTY_REGISTRATION_DAYS` | 30 days | Warranty (dealer purchases) |
| `GRIEVANCE_ACK_HOURS` | 48 hours | Privacy, terms (grievance officer) |
| `GRIEVANCE_RESOLUTION_DAYS` | 30 days | Privacy, terms (grievance officer) |
| Aqua warranty | "As per manufacturer warranty. Details on the product page." | Warranty |

## src/demo/config.ts (also used in the policies)

| Value | Current placeholder |
|---|---|
| `FREE_SHIPPING_THRESHOLD` | ₹999 |
| `STANDARD_SHIPPING_FEE` | ₹79 |
| `EXPRESS_SHIPPING_FEE` | ₹149 |
| `COD_MAX_ORDER_TOTAL` | ₹20,000 |
| `DELIVERY_DAYS` | Standard 3–5, express 1–2 working days |
| `CONTACT.hours` | Mon–Sat, 9:30 am – 6:30 pm |
| `CONTACT.whatsappDisplay` | Which number is on WhatsApp |
| `CALLBACK_TIME` | "within 24 hours" (decided; change here only) |

Before launch, have the full policy text checked by a legal adviser.
