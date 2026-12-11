import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import EmiSummary from "./components/EmiSummary";
import LoanBreakdown from "./components/LoanBreakdown";
import LoanForm from "./components/LoanForm";
import { calculateEmi } from "./utils/emiCalculator";
import type { LoanInputs } from "./types/loan";

const initialValues: LoanInputs = {
  amount: 500000,
  annualInterestRate: 10.5,
  tenureYears: 5,
};

function validate(
  values: LoanInputs,
): Partial<Record<keyof LoanInputs, string>> {
  const errors: Partial<Record<keyof LoanInputs, string>> = {};

  if (
    !Number.isFinite(values.amount) ||
    values.amount < 1000 ||
    values.amount > 100000000
  ) {
    errors.amount = "Enter an amount between ₹1,000 and ₹10 Cr.";
  }
  if (
    !Number.isFinite(values.annualInterestRate) ||
    values.annualInterestRate < 0 ||
    values.annualInterestRate > 36
  ) {
    errors.annualInterestRate = "Enter an annual rate between 0% and 36%.";
  }
  if (
    !Number.isFinite(values.tenureYears) ||
    values.tenureYears < 1 / 12 ||
    values.tenureYears > 30
  ) {
    errors.tenureYears = "Enter a tenure between 1 month and 30 years.";
  }

  return errors;
}

export default function App() {
  const [values, setValues] = useState<LoanInputs>(initialValues);
  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateEmi(values);
  }, [values, hasErrors]);

  const handleChange = (field: keyof LoanInputs, value: number) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  return (
    <main className="app-shell">
      <div className="page-content" id="top">
        <section className="intro">
          <h1>
            Loan EMI <span>Calculator</span>
          </h1>
          <p>
            Get a clearer picture of your monthly payments. Estimate your EMI,
            total interest and repayment in seconds.
          </p>
        </section>

        <div className="calculator-layout">
          <div className="left-column">
            <LoanForm values={values} errors={errors} onChange={handleChange} />
          </div>
          <div className="right-column" aria-live="polite">
            {result ? (
              <>
                <EmiSummary result={result} />
                <LoanBreakdown result={result} />
              </>
            ) : (
              <div className="panel validation-panel">
                <Calculator size={26} />
                <h2>Check your loan details</h2>
                <p>
                  Correct the highlighted fields to see your estimated EMI and
                  repayment breakdown.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
