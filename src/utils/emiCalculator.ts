import type { EmiResult, LoanInputs } from '../types/loan';

/**
 * Calculates the standard reducing-balance EMI.
 * The interest rate is entered as an annual percentage (e.g. 10.5).
 */
export function calculateEmi({
  amount,
  annualInterestRate,
  tenureYears,
}: LoanInputs): EmiResult {
  const months = Math.round(tenureYears * 12);
  const monthlyRate = annualInterestRate / 12 / 100;

  if (amount <= 0 || months <= 0 || annualInterestRate < 0) {
    throw new Error('Loan inputs must be valid positive values.');
  }

  // A zero-interest loan is a useful edge case; avoid division by zero.
  const monthlyEmi =
    monthlyRate === 0
      ? amount / months
      : (amount *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = monthlyEmi * months;

  return {
    monthlyEmi,
    totalPayment,
    totalInterest: totalPayment - amount,
    principal: amount,
    months,
  };
}