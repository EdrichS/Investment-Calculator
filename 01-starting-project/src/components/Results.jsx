import { calculateInvestmentResults, formatter } from '../util/investment.js';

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

  return (
    <table id="result">
      <thead>
        <tr>
          <th className="center">Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
        </tr>
      </thead>
      <tbody>
        {results.map((yearData) => (
          <tr key={yearData.year}>
            <td className="center">{yearData.year}</td>
            <td>{formatter.format(yearData.valueEndOfYear)}</td>
            <td>{formatter.format(yearData.interest)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

}