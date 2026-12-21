/**
 * BESCOM (Bengaluru) electricity tariff used by the solar savings calculator.
 * Every number below comes from a KERC order or a report on one; see `sources`.
 * Check these once a year (KERC issues new rates from 1 April) and update them here.
 */

export type TariffConnection = 'home' | 'business'

export type ExportSlab = { upToKw: number; rate: number }

export const BESCOM_TARIFF = {
  /** Which period these rates are for. */
  period: 'FY 2026-27 (bills for meter readings from 1 April 2026)',
  connection: {
    home: {
      label: 'Home',
      schedule: 'LT-1 domestic',
      /** ₹ per unit (kWh). Single slab, no 0–100 / above-100 split any more. */
      energyPerUnit: 5.8,
      /** ₹ per kW of sanctioned load, per month. */
      fixedPerKw: 150,
    },
    business: {
      label: 'Shop / office',
      schedule: 'LT-3(a) commercial',
      energyPerUnit: 6.8,
      fixedPerKw: 215,
    },
  } satisfies Record<
    TariffConnection,
    { label: string; schedule: string; energyPerUnit: number; fixedPerKw: number }
  >,
  /** Pension and gratuity surcharge, ₹ per unit (FY 2026-27). */
  pensionSurchargePerUnit: 0.35,
  /** "FY25 True up Charges", ₹ per unit, on bills from May 2026 to April 2027. */
  trueUpPerUnit: 0.56,
  /** State electricity tax, % of energy charges. */
  electricityTaxPercent: 9,
  /** Rebate on fixed charges for homes with rooftop solar (sanctioned load up to 10 kW), ₹ per kW of solar per month. */
  solarRebatePerKw: 25,
  solarRebateMaxLoadKw: 10,
  /** What BESCOM pays for extra units sent to the grid (KERC order of 25 Aug 2026, valid to 30 Jun 2029). */
  exportRate: {
    /** Homes 1–10 kW without the PM Surya Ghar subsidy. */
    homeWithoutSubsidy: 3.89,
    /** Homes with the PM Surya Ghar subsidy, by system size. */
    homeWithSubsidy: [
      { upToKw: 2, rate: 1.96 },
      { upToKw: 3, rate: 2.14 },
      { upToKw: Number.POSITIVE_INFINITY, rate: 2.58 },
    ] satisfies ExportSlab[],
    /** Others, non-DCR panels (₹3.11 with DCR panels). */
    business: 2.34,
  },
  /** Capacity utilisation factor KERC uses for rooftop solar in Karnataka (19% ≈ 4.5 units per kW per day). */
  kercCufPercent: 19,
  /** Panels lose a little output every year. */
  panelDegradationPercent: 0.5,
  /** kg of CO₂ per unit of grid electricity in India (approx.). */
  co2KgPerUnit: 0.71,
  /** Gruha Jyothi: homes get up to this many units free each month (eligibility based on past use). */
  gruhaJyothiMaxUnits: 200,
}

export type TariffSource = { label: string; detail: string; href?: string }

export const TARIFF_SOURCES: TariffSource[] = [
  {
    label: 'KERC Tariff Order, 27 March 2025 (FY 2025-26 to 2027-28)',
    detail:
      'Homes (LT-1): ₹5.80 per unit and ₹150 per kW a month for FY 2026-27. Shops and offices (LT-3a): ₹6.80 per unit and ₹215 per kW. Rooftop solar rebate of ₹25 per kW on fixed charges for homes up to 10 kW.',
    href: 'https://kerc.karnataka.gov.in',
  },
  {
    label: 'KERC true-up order, 17 April 2026',
    detail:
      'BESCOM adds 56 paise per unit as "FY25 True up Charges" on bills from May 2026 to April 2027.',
    href: 'https://www.deccanherald.com/india/karnataka/bescom-electricity-bills-set-to-be-dearer-from-may-3972080',
  },
  {
    label: 'Pension and gratuity surcharge (KERC, March 2025)',
    detail: '35 paise per unit in FY 2026-27, for the pension of retired KPTCL and ESCOM staff.',
    href: 'https://www.deccanherald.com/india/karnataka/karnataka-power-tariff-to-rise-by-36-paiseunit-from-april-1-3455029',
  },
  {
    label: 'KERC rooftop solar tariff order, 25 August 2026 (valid to 30 June 2029)',
    detail:
      'BESCOM pays homes ₹3.89 per extra unit, or ₹1.96 (up to 2 kW), ₹2.14 (2–3 kW) and ₹2.58 (above 3 kW) with the PM Surya Ghar subsidy. Others: ₹2.34 (non-DCR panels). KERC assumes a 19% capacity utilisation factor.',
    href: 'http://srtpv.bescom.org/document/KERC%20Tariff%20Order%20from%2025.08.2026.pdf',
  },
  {
    label: 'PM Surya Ghar: Muft Bijli Yojana',
    detail:
      'Central subsidy for homes: ₹30,000 per kW for the first 2 kW and ₹18,000 for the 3rd kW, up to ₹78,000.',
    href: 'https://pmsuryaghar.gov.in',
  },
  {
    label: 'Karnataka electricity tax',
    detail: '9% of energy charges, as printed on BESCOM bills.',
  },
]
