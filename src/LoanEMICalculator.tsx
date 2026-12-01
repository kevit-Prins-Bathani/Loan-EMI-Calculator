import { useId, useState } from 'react';
import { calculateEMI, validate, type LoanInputs } from './emi';

const defaults = { amount: '500000', rate: '8.5', tenure: '60' };
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

const fields = [
  { key: 'amount', label: 'Loan amount (₹)', min: 0.01, max: 1e9, step: 'any' },
  { key: 'rate', label: 'Annual interest rate (%)', min: 0, max: 100, step: 'any' },
  { key: 'tenure', label: 'Loan tenure (months)', min: 1, max: 480, step: 1 },
] as const;

export default function LoanEMICalculator() {
  const id = useId();
  const [inputs, setInputs] = useState<LoanInputs>(defaults);
  const errors = validate(inputs);
  const principal = Number(inputs.amount);
  const result = Object.keys(errors).length
    ? null
    : calculateEMI(principal, Number(inputs.rate), Number(inputs.tenure));
  const principalShare = result ? (principal / result.totalPayment) * 100 : 0;

  return (
    <main className="calculator">
      <header>
        <h1>Loan EMI calculator</h1>
        <p>Estimate your monthly payments and total borrowing cost.</p>
      </header>

      <div className="layout">
        <section className="panel" aria-label="Loan details">
          <h2>Loan details</h2>
          {fields.map(({ key, label, min, max, step }) => {
            const fieldId = `${id}-${key}`;
            const error = errors[key];

            return (
              <div className="field" key={key}>
                <label htmlFor={fieldId}>{label}</label>
                <input
                  id={fieldId}
                  type="number"
                  min={min}
                  max={max}
                  step={step}
                  required
                  value={inputs[key]}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    setInputs((previous) => ({ ...previous, [key]: value }));
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${fieldId}-error` : undefined}
                />
                {error && (
                  <small className="error" id={`${fieldId}-error`}>
                    {error}
                  </small>
                )}
              </div>
            );
          })}
          <button type="button" onClick={() => setInputs(defaults)}>
            Reset calculator
          </button>
        </section>

        <section className="panel results" aria-label="Loan estimate" aria-live="polite">
          <h2>Your estimate</h2>
          {result ? (
            <>
              <p className="muted">Monthly EMI</p>
              <p className="emi">{currency.format(result.monthlyEMI)}</p>
              <div
                className="bar"
                role="img"
                aria-label={`Principal ${principalShare.toFixed(1)}%, interest ${(100 - principalShare).toFixed(1)}%`}
              >
                <span style={{ width: `${principalShare}%` }} />
              </div>
              <dl>
                <div>
                  <dt><i className="principal" />Principal</dt>
                  <dd>{currency.format(principal)}</dd>
                </div>
                <div>
                  <dt><i className="interest" />Total interest</dt>
                  <dd>{currency.format(result.totalInterest)}</dd>
                </div>
                <div className="total">
                  <dt>Total payment</dt>
                  <dd>{currency.format(result.totalPayment)}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p>Enter valid loan details to see your estimate.</p>
          )}
        </section>
      </div>

      <footer>
        Estimates assume a fixed interest rate and monthly repayments. Fees and taxes are excluded.
      </footer>
    </main>
  );
}
