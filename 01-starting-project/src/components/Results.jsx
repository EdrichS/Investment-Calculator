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

  function getInvestedCapital(year) {
    return Number(initialInvestment) + Number(annualInvestment) * year;
  }

  return (
    <table id="result">
      <thead>
        <tr>
          <th className="center">Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {results.map((yearData) => (
          <tr key={yearData.year}>
            <td className="center">{yearData.year}</td>
            <td>{formatter.format(yearData.valueEndOfYear)}</td>
            <td>{formatter.format(yearData.interest)}</td>
            <td>
              {formatter.format(
                yearData.valueEndOfYear - getInvestedCapital(yearData.year)
              )}
            </td>
            <td>{formatter.format(getInvestedCapital(yearData.year))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}