import Input from './Input.jsx';

export default function UserInput({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
  onInitialChange,
  onAnnualChange,
  onReturnChange,
  onDurationChange,
}) {
  return (
    <section id="user-input">
      <div className="input-group">
        <Input
          label="Initial Investment"
          value={initialInvestment}
          onChange={(event) => onInitialChange(event.target.value)}
        />
        <Input
          label="Annual Investment"
          value={annualInvestment}
          onChange={(event) => onAnnualChange(event.target.value)}
        />
      </div>
      <div className="input-group">
        <Input
          label="Expected Return"
          value={expectedReturn}
          onChange={(event) => onReturnChange(event.target.value)}
        />
        <Input
          label="Duration"
          value={duration}
          onChange={(event) => onDurationChange(event.target.value)}
        />
      </div>
    </section>
  );
}