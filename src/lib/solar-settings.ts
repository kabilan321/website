import { SOLAR, type SolarValues } from '@/demo/config'

import { getSolarSettings } from './medusa'

/** Shape of the admin's solar settings (admin/src/lib/solar-calculator.ts → SolarSettings). */
export type BackendSolarSettings = {
  units_per_kw_month: number
  roof_sqft_per_kw: number
  tariff_per_unit: number
  cost_per_watt_home: number
  cost_per_watt_business: number
  panel_wp: number
  min_kw: number
  max_kw_home: number
  max_kw_business: number
  lifetime_years: number
  tariff_escalation_pct: number
  subsidy_per_kw_first_two: number
  subsidy_third_kw: number
  subsidy_cap: number
}

const ok = (n: unknown, min = 0): n is number => typeof n === 'number' && Number.isFinite(n) && n >= min

/** Backend values → calculator values. Any missing or broken number keeps the fallback. */
export function toSolarValues(s: Partial<BackendSolarSettings> | null | undefined): SolarValues {
  if (!s) return SOLAR
  const pick = (value: unknown, fallback: number, min = 0.0001) => (ok(value, min) ? value : fallback)
  return {
    UNITS_PER_KW_PER_MONTH: pick(s.units_per_kw_month, SOLAR.UNITS_PER_KW_PER_MONTH),
    ROOF_SQFT_PER_KW: pick(s.roof_sqft_per_kw, SOLAR.ROOF_SQFT_PER_KW),
    TARIFF_PER_UNIT: pick(s.tariff_per_unit, SOLAR.TARIFF_PER_UNIT),
    COST_PER_WATT: {
      home: pick(s.cost_per_watt_home, SOLAR.COST_PER_WATT.home),
      business: pick(s.cost_per_watt_business, SOLAR.COST_PER_WATT.business),
    },
    PANEL_WP: pick(s.panel_wp, SOLAR.PANEL_WP),
    MIN_KW: pick(s.min_kw, SOLAR.MIN_KW),
    MAX_KW: { home: pick(s.max_kw_home, SOLAR.MAX_KW.home), business: pick(s.max_kw_business, SOLAR.MAX_KW.business) },
    LIFETIME_YEARS: pick(s.lifetime_years, SOLAR.LIFETIME_YEARS),
    TARIFF_ESCALATION_PERCENT: pick(s.tariff_escalation_pct, SOLAR.TARIFF_ESCALATION_PERCENT, 0),
    SUBSIDY: {
      perKwFirstTwo: pick(s.subsidy_per_kw_first_two, SOLAR.SUBSIDY.perKwFirstTwo, 0),
      thirdKw: pick(s.subsidy_third_kw, SOLAR.SUBSIDY.thirdKw, 0),
      cap: pick(s.subsidy_cap, SOLAR.SUBSIDY.cap, 0),
    },
  }
}

/** Calculator values from the admin (cached ~60 s), or the built-in fallback if the admin is down. */
export async function getSolarValues(): Promise<SolarValues> {
  const res = await getSolarSettings<BackendSolarSettings>()
  return toSolarValues(res?.solar)
}
