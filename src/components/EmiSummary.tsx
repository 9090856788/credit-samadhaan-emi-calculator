import { ArrowUpRight, IndianRupee, Wallet } from 'lucide-react';
import type { EmiResult } from '../types/loan';

interface EmiSummaryProps {
  result: EmiResult;
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export default function EmiSummary({ result }: EmiSummaryProps) {
  return (
    <section className="summary-card" aria-labelledby="emi-summary-title">
      <div className="summary-topline">
        <div>
          <p className="eyebrow">YOUR MONTHLY PAYMENT</p>
          <h2 id="emi-summary-title">Estimated EMI</h2>
        </div>
        <div className="summary-icon"><IndianRupee size={21} /></div>
      </div>

      <p className="emi-value">{currency.format(result.monthlyEmi)}</p>
      <p className="summary-caption">Per month for {result.months} instalments</p>

      <div className="summary-divider" />

      <div className="summary-stat">
        <span><Wallet size={16} /> Total interest</span>
        <strong>{currency.format(result.totalInterest)}</strong>
      </div>
      <div className="summary-stat">
        <span><ArrowUpRight size={16} /> Total repayment</span>
        <strong>{currency.format(result.totalPayment)}</strong>
      </div>
    </section>
  );
}