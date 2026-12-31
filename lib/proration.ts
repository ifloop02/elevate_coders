// lib/proration.ts — 8-Week Winter 2027 Program Tuition & Proration Calculator

export const PROGRAM_TOTAL_TUITION = 155.0 // $155 total for the full 8-week Winter program
export const TOTAL_PROGRAM_WEEKS = 8
export const PRICE_PER_SESSION = PROGRAM_TOTAL_TUITION / TOTAL_PROGRAM_WEEKS // $19.375 per Thursday session
export const VACATION_CREDIT_PER_SESSION = PRICE_PER_SESSION

export interface PricingBreakdown {
  selectedWeeks: number
  totalVacationDays: number
  baseTotal: number
  vacationCredit: number
  proratedTotal: number
  discountPercent: number
  discountAmount: number
  referralCreditApplied: number
  finalTotal: number
}

export function calculatePricing(
  selectedWeekCount: number,
  vacationDayCount: number,
  discountPercent: number = 0,
  referralCredit: number = 0
): PricingBreakdown {
  // If all 8 weeks selected, base total is $155.00. Otherwise proportional at $19.375/session
  const baseTotal = selectedWeekCount === TOTAL_PROGRAM_WEEKS
    ? PROGRAM_TOTAL_TUITION
    : Number((selectedWeekCount * PRICE_PER_SESSION).toFixed(2))

  const vacationCredit = Number((vacationDayCount * VACATION_CREDIT_PER_SESSION).toFixed(2))
  const proratedTotal = Math.max(0, Number((baseTotal - vacationCredit).toFixed(2)))
  const discountAmount = Number((proratedTotal * (discountPercent / 100)).toFixed(2))
  const afterDiscount = Math.max(0, Number((proratedTotal - discountAmount).toFixed(2)))
  const referralCreditApplied = Math.min(afterDiscount, Number(referralCredit.toFixed(2)))
  const finalTotal = Math.max(0, Number((afterDiscount - referralCreditApplied).toFixed(2)))

  return {
    selectedWeeks: selectedWeekCount,
    totalVacationDays: vacationDayCount,
    baseTotal,
    vacationCredit,
    proratedTotal,
    discountPercent,
    discountAmount,
    referralCreditApplied,
    finalTotal,
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}
