import { useState } from 'react';
import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

function App() {
  // start of changed code
  const [initialInvestment, setInitialInvestment] = useState(69);
  const [annualInvestment, setAnnualInvestment] = useState(1855);
  const [expectedReturn, setExpectedReturn] = useState(67);
  const [duration, setDuration] = useState(12);

  return (
    <>
      <Header />
      <UserInput
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
        expectedReturn={expectedReturn}
        duration={duration}
        onInitialChange={setInitialInvestment}
        onAnnualChange={setAnnualInvestment}
        onReturnChange={setExpectedReturn}
        onDurationChange={setDuration}
        />
      <Results
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
        expectedReturn={expectedReturn}
        duration={duration}
      />
    </>
  )
}

export default App