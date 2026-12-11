import type { EmiResult } from '../types/loan';

interface LoanBreakdownProps {
  result: EmiResult;
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export default function LoanBreakdown({ result }: LoanBreakdownProps) {
  const interestPercentage = (result.totalInterest / result.totalPayment) * 100;
  const principalPercentage = 100 - interestPercentage;

  return (
    <section className="panel breakdown-panel" aria-labelledby="breakdown-title">
      <div className="section-heading">
        <div className="section-icon"><span className="pie-icon">◒</span></div>
        <div>
          <h2 id="breakdown-title">Payment breakdown</h2>
          <p>See how your repayment is divided</p>
        </div>
      </div>

      <div
        className="breakdown-bar"
        role="img"
        aria-label={`Principal ${principalPercentage.toFixed(1)} percent, interest ${interestPercentage.toFixed(1)} percent`}
      >
        <div className="principal-bar" style={{ width: `${principalPercentage}%` }} />
        <div className="interest-bar" style={{ width: `${interestPercentage}%` }} />
      </div>

      <div className="breakdown-legend">
        <div className="legend-item">
          <span className="legend-dot principal-dot" />
          <div><span>Principal amount</span><strong>{currency.format(result.principal)}</strong></div>
          <small>{principalPercentage.toFixed(1)}%</small>
        </div>
        <div className="legend-item">
          <span className="legend-dot interest-dot" />
          <div><span>Total interest</span><strong>{currency.format(result.totalInterest)}</strong></div>
          <small>{interestPercentage.toFixed(1)}%</small>
        </div>
      </div>
      <p className="disclaimer">This is an estimate for illustration. Actual EMI may vary based on lender terms, fees and rounding.</p>
    </section>
  );
}