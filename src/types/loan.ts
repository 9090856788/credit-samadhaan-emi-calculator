export interface LoanInputs {
  amount: number;
  annualInterestRate: number;
  tenureYears: number;
}

export interface EmiResult {
  monthlyEmi: number;
  totalPayment: number;
  totalInterest: number;
  principal: number;
  months: number;
}