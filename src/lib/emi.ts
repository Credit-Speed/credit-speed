/**
 * The EMI formula, in one place: the homepage calculator and the shop both use
 * it, so the website can never quote two different instalments for one phone.
 *
 * Reducing balance. Verified against a real Delivery Order dated 20 Oct 2026:
 * a net loan of ₹24,414 over 6 months produced an EMI of ₹4,383, which this
 * reproduces at 26.00%. A flat-rate calculation is out by ₹235 a month.
 *
 * Transwarranty have since raised the rate to 27% across all tenures, up from
 * 24.07% on short tenures and 25.45% on long ones.
 */
export const ANNUAL_RATE_PCT = 27;

export function monthlyEmi(financed: number, months: number, annualRatePct: number = ANNUAL_RATE_PCT): number {
  if (financed <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  const f = Math.pow(1 + r, months);
  return (financed * r * f) / (f - 1);
}
