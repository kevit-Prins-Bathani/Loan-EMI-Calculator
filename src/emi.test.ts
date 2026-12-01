import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateEMI, validate } from './emi.ts';

test('calculates monthly EMI and total interest for a standard loan', () => {
  const result = calculateEMI(500000, 8.5, 60);

  assert.equal(result.monthlyEMI.toFixed(2), '10258.27');
  assert.equal(result.totalInterest.toFixed(2), '115495.94');
  assert.equal(result.totalPayment.toFixed(2), '615495.94');
});

test('splits principal evenly when the rate is zero', () => {
  assert.deepEqual(calculateEMI(120000, 0, 12), {
    monthlyEMI: 10000,
    totalInterest: 0,
    totalPayment: 120000,
  });
});

test('reports each invalid field and rejects invalid calculation inputs', () => {
  const errors = validate({ amount: '', rate: '-1', tenure: '1.5' });

  assert.deepEqual(Object.keys(errors), ['amount', 'rate', 'tenure']);
  assert.ok(validate({ amount: '1000', rate: '', tenure: '12' }).rate);
  assert.throws(() => calculateEMI(1000, 5, 0), RangeError);
});

test('handles a one-month loan and an extremely small annual rate', () => {
  assert.equal(calculateEMI(1000, 12, 1).monthlyEMI.toFixed(2), '1010.00');
  assert.equal(calculateEMI(0.01, 1e-320, 1).monthlyEMI.toFixed(2), '0.01');
});
