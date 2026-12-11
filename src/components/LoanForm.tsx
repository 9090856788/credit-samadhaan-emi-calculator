import { Banknote, CalendarDays, Percent } from 'lucide-react';
import NumberField from './NumberField';
import type { LoanInputs } from '../types/loan';

interface LoanFormProps {
  values: LoanInputs;
  errors: Partial<Record<keyof LoanInputs, string>>;
  onChange: (field: keyof LoanInputs, value: number) => void;
}

export default function LoanForm({ values, errors, onChange }: LoanFormProps) {
  return (
    <section className="panel form-panel" aria-labelledby="loan-details-title">
      <div className="section-heading">
        <div className="section-icon"><Banknote size={19} /></div>
        <div>
          <h2 id="loan-details-title">Loan details</h2>
          <p>Adjust the values to calculate your EMI</p>
        </div>
      </div>

      <NumberField
        id="loan-amount"
        label="Loan amount"
        prefix="₹"
        value={values.amount}
        min={1000}
        max={100000000}
        step={1000}
        helperText="Min ₹1,000 · Max ₹10 Cr"
        error={errors.amount}
        onChange={(value) => onChange('amount', value)}
      />

      <NumberField
        id="interest-rate"
        label="Interest rate (per annum)"
        suffix="% p.a."
        value={values.annualInterestRate}
        min={0}
        max={36}
        step={0.1}
        helperText="0% to 36%"
        error={errors.annualInterestRate}
        onChange={(value) => onChange('annualInterestRate', value)}
      />

      <NumberField
        id="tenure-years"
        label="Loan tenure"
        suffix="Years"
        value={values.tenureYears}
        min={1 / 12}
        max={30}
        step={1}
        helperText="1 month to 30 years"
        error={errors.tenureYears}
        onChange={(value) => onChange('tenureYears', value)}
      />

      <div className="field-note">
        <Percent size={15} />
        <span>Interest is calculated on a reducing balance basis.</span>
        <CalendarDays size={15} />
      </div>
    </section>
  );
}