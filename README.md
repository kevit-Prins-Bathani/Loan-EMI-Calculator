# Loan EMI Calculator

A responsive loan calculator built with React, TypeScript and Vite. Enter the principal in INR, annual interest rate and tenure in months to calculate monthly EMI, total interest and total repayment in real time.

## Getting started

Requires Node.js 22.6+ and npm.

```bash
npm ci
npm run dev
```

Open the local URL displayed by Vite.

## Features

- Live EMI and interest calculation
- Field-level validation and zero-interest support
- Principal/interest breakdown and reset button
- Responsive layout and accessible input labels
- Separate, reusable calculation functions and React component

## Calculation

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where P is principal, r is the annual percentage rate divided by 1200, and n is tenure in months. For zero interest, EMI = P / n. Total interest = EMI × n − P. Calculations retain full precision until display.

Example: ₹5,00,000 at 8.5% for 60 months produces EMI ₹10,258.27 and total interest ₹1,15,495.94.

All validation and calculations run in the browser.

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

Run `npm test` to check the EMI formula, zero-interest loans, and invalid inputs.

The calculator assumes a fixed interest rate and monthly repayments. Processing fees, taxes and other charges are excluded. Supported ranges: ₹0.01–₹100 crore, 0–100% annual interest, and 1–480 whole months.
