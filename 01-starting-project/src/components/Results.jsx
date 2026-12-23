import { calculateInvestmentResults } from '../util/investment.js';

export default function Results({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const results = calculateInvestmentResults({
    initialInvestment: Number(initialInvestment),
    annualInvestment: Number(annualInvestment),
    expectedReturn: Number(expectedReturn),
    duration: Number(duration),
  });

  console.log(results);

  return <p className="center">Calculated {results.length} years.</p>;
}