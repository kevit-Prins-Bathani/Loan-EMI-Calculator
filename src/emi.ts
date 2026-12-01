export type LoanInputs = {
  amount: string;
  rate: string;
  tenure: string;
};

export function validate(input: LoanInputs) {
  const amount = Number(input.amount);
  const rate = Number(input.rate);
  const tenure = Number(input.tenure);
  const errors: Partial<Record<keyof LoanInputs, string>> = {};

  if (!Number.isFinite(amount) || amount < 0.01 || amount > 1e9) {
    errors.amount = 'Enter an amount between ₹0.01 and ₹100 crore.';
  }

  if (!input.rate.trim() || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter an annual rate between 0 and 100%.';
  }

  if (!Number.isInteger(tenure) || tenure < 1 || tenure > 480) {
    errors.tenure = 'Enter a whole number from 1 to 480 months.';
  }

  return errors;
}

export function calculateEMI(principal: number, annualRate: number, months: number) {
  const errors = validate({
    amount: String(principal),
    rate: String(annualRate),
    tenure: String(months),
  });

  if (Object.keys(errors).length > 0) {
    throw new RangeError('Invalid loan parameters');
  }

  const rate = annualRate / 1200;
  const monthlyEMI = rate === 0
    ? principal / months
    : principal * (rate / -Math.expm1(-months * Math.log1p(rate)));
  const totalInterest = rate === 0 ? 0 : Math.max(0, monthlyEMI * months - principal);

  return { monthlyEMI, totalInterest, totalPayment: principal + totalInterest };
}
