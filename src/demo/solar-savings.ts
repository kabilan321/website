/**
 * Solar savings for a BESCOM customer: works out the current bill line by line,
 * the bill after rooftop solar (net metering), and the cost, subsidy and payback.
 * Pure functions, no UI, so the numbers can be checked and tested on their own.
 */
import { estimateSubsidy, type SolarValues } from './config'
import { BESCOM_TARIFF, type TariffConnection } from './data/bescom-tariff'

export type SavingsInput = {
  connection: TariffConnection
  mode: 'bill' | 'units'
  /** Monthly bill in ₹ (mode 'bill'). */
  bill: number
  /** Monthly units used (mode 'units'). */
  units: number
  /** Sanctioned load on the BESCOM bill, kW. */
  loadKw: number
  /** Shadow-free roof area in sq ft, 0 = not sure. */
  roofSqft: number
  /** Home applies for the PM Surya Ghar subsidy. */
  subsidy: boolean
}

export type BillLines = {
  units: number
  fixed: number
  solarRebate: number
  energy: number
  pension: number
  trueUp: number
  tax: number
  total: number
}

export type SavingsResult = {
  units: number
  now: BillLines
  after: BillLines
  systemKw: number
  /** Why the system is smaller than the usage needs, if it is. */
  limitedBy: 'load' | 'roof' | 'max' | null
  panels: number
  roofNeededSqft: number
  generationMonth: number
  exportedUnits: number
  exportRate: number
  exportCredit: number
  monthlySaving: number
  yearlySaving: number
  systemCost: number
  subsidyAmount: number
  netCost: number
  paybackYears: number | null
  lifetimeSaving: number
  co2TonnesYear: number
}

const rates = (connection: TariffConnection) => BESCOM_TARIFF.connection[connection]

/** Energy-linked charges for a number of units. */
const unitCharges = (units: number, connection: TariffConnection) => {
  const energy = units * rates(connection).energyPerUnit
  return {
    energy,
    pension: units * BESCOM_TARIFF.pensionSurchargePerUnit,
    trueUp: units * BESCOM_TARIFF.trueUpPerUnit,
    tax: (energy * BESCOM_TARIFF.electricityTaxPercent) / 100,
  }
}

/** ₹ the bill goes up for each extra unit used. */
export const costPerUnit = (connection: TariffConnection): number => {
  const c = unitCharges(1, connection)
  return c.energy + c.pension + c.trueUp + c.tax
}

/** A BESCOM bill, line by line. */
export const billFor = (
  units: number,
  loadKw: number,
  connection: TariffConnection,
  solarRebate = 0,
): BillLines => {
  const fixed = loadKw * rates(connection).fixedPerKw
  const c = unitCharges(units, connection)
  const total = Math.max(0, fixed - solarRebate) + c.energy + c.pension + c.trueUp + c.tax
  return { units, fixed, solarRebate, ...c, total }
}

/** Units used, worked back from a monthly bill. */
export const unitsFromBill = (bill: number, loadKw: number, connection: TariffConnection): number =>
  Math.max(0, (bill - loadKw * rates(connection).fixedPerKw) / costPerUnit(connection))

/** BESCOM's rate for extra units sent to the grid. */
export const exportRateFor = (
  connection: TariffConnection,
  systemKw: number,
  subsidy: boolean,
): number => {
  const { exportRate } = BESCOM_TARIFF
  if (connection === 'business') return exportRate.business
  if (!subsidy) return exportRate.homeWithoutSubsidy
  return (
    exportRate.homeWithSubsidy.find((slab) => systemKw <= slab.upToKw)?.rate ??
    exportRate.homeWithoutSubsidy
  )
}

const halfUp = (kw: number) => Math.ceil(kw * 2 - 1e-9) / 2
const halfDown = (kw: number) => Math.floor(kw * 2 + 1e-9) / 2

export const calculateSavings = (input: SavingsInput, v: SolarValues): SavingsResult => {
  const { connection } = input
  const loadKw = Math.max(1, input.loadKw)
  const units =
    input.mode === 'units'
      ? Math.max(0, input.units)
      : unitsFromBill(input.bill, loadKw, connection)
  const now = billFor(units, loadKw, connection)

  // System size: enough to cover the usage, within the sanctioned load (net metering limit),
  // the roof and the largest system we quote online.
  const needed = Math.max(v.MIN_KW, halfUp(units / v.UNITS_PER_KW_PER_MONTH))
  const limits: { kind: NonNullable<SavingsResult['limitedBy']>; kw: number }[] = [
    { kind: 'max', kw: v.MAX_KW[connection] },
    { kind: 'load', kw: loadKw },
  ]
  if (input.roofSqft > 0) limits.push({ kind: 'roof', kw: input.roofSqft / v.ROOF_SQFT_PER_KW })
  const tightest = limits.reduce((a, b) => (b.kw < a.kw ? b : a))
  const capKw = Math.max(v.MIN_KW, halfDown(tightest.kw))
  const systemKw = Math.min(needed, capKw)
  const limitedBy = needed > capKw ? tightest.kind : null

  const generationMonth = systemKw * v.UNITS_PER_KW_PER_MONTH
  const imported = Math.max(0, units - generationMonth)
  const exportedUnits = Math.max(0, generationMonth - units)

  const rebate =
    connection === 'home' && loadKw <= BESCOM_TARIFF.solarRebateMaxLoadKw
      ? Math.min(systemKw * BESCOM_TARIFF.solarRebatePerKw, now.fixed)
      : 0
  const after = billFor(imported, loadKw, connection, rebate)
  const subsidy = connection === 'home' && input.subsidy
  const exportRate = exportRateFor(connection, systemKw, subsidy)
  const exportCredit = exportedUnits * exportRate

  const monthlySaving = Math.max(0, now.total - after.total + exportCredit)
  const yearlySaving = monthlySaving * 12

  const systemCost = systemKw * 1000 * v.COST_PER_WATT[connection]
  const subsidyAmount = subsidy ? estimateSubsidy(systemKw, 'home', v) : 0
  const netCost = systemCost - subsidyAmount

  // Long term: tariffs rise each year, panels slowly lose output.
  const escalation = v.TARIFF_ESCALATION_PERCENT / 100
  const degradation = BESCOM_TARIFF.panelDegradationPercent / 100
  let lifetimeSaving = 0
  let paybackYears: number | null = null
  for (let year = 1; year <= v.LIFETIME_YEARS; year++) {
    const saving = yearlySaving * (1 + escalation) ** (year - 1) * (1 - degradation) ** (year - 1)
    if (paybackYears === null && saving > 0 && lifetimeSaving + saving >= netCost) {
      paybackYears = year - 1 + (netCost - lifetimeSaving) / saving
    }
    lifetimeSaving += saving
  }

  return {
    units,
    now,
    after,
    systemKw,
    limitedBy,
    panels: Math.ceil((systemKw * 1000) / v.PANEL_WP),
    roofNeededSqft: Math.round(systemKw * v.ROOF_SQFT_PER_KW),
    generationMonth,
    exportedUnits,
    exportRate,
    exportCredit,
    monthlySaving,
    yearlySaving,
    systemCost,
    subsidyAmount,
    netCost,
    paybackYears,
    lifetimeSaving: lifetimeSaving - netCost,
    co2TonnesYear: (generationMonth * 12 * BESCOM_TARIFF.co2KgPerUnit) / 1000,
  }
}
