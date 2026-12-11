# Loan EMI Calculator

A clean, responsive Loan EMI Calculator built with **React**, **TypeScript**, and **Vite**. It lets users enter a loan amount, annual interest rate, and tenure to estimate their monthly EMI, total interest payable, total repayment, and principal-vs-interest breakdown in real time.

## Preview

![Loan EMI Calculator preview](docs/preview.png)

## Features

- **Real-time EMI Calculation**: Computes monthly EMI, total interest, total repayment, and instalment count using the standard reducing-balance formula.
- **Input Validation**: Validates all inputs with clear inline error states and accessible `aria-invalid` / `aria-live` feedback:
  - **Loan amount**: ₹1,000 to ₹10,00,00,000 (₹10 Cr)
  - **Interest rate (per annum)**: 0% to 36% (handles 0% interest loans without division by zero)
  - **Loan tenure**: 1 month (`1/12` year) to 30 years
- **Payment Breakdown**: Displays a visual principal vs. interest split bar alongside Indian Rupee (`en-IN`) formatted figures.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Lucide React** for icons

## Project Structure

```text
src/
├── components/
│   ├── EmiSummary.tsx      # Monthly EMI, total interest, and total repayment card
│   ├── LoanBreakdown.tsx   # Principal vs. interest visual bar and legend
│   ├── LoanForm.tsx        # Loan amount, interest rate, and tenure inputs
│   └── NumberField.tsx     # Reusable numeric input with validation & accessibility
├── types/
│   └── loan.ts             # LoanInputs and EmiResult TypeScript interfaces
├── utils/
│   └── emiCalculator.ts    # Reducing-balance EMI calculation logic
├── App.tsx                 # State management, validation, and layout
├── main.tsx                # Application entry point
└── styles.css              # Component and responsive layout styles
```

## EMI Formula

For a principal $P$, monthly interest rate $r = \frac{\text{annual rate}}{12 \times 100}$, and tenure $n = \text{years} \times 12$ months:

$$\text{EMI} = \frac{P \cdot r \cdot (1 + r)^n}{(1 + r)^n - 1}$$

When the interest rate is `0%`, the monthly EMI simplifies to $P / n$.

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Run linter / preview production build**

   ```bash
   npm run lint
   npm run preview
   ```

  
