import './App.css'
import { useState } from 'react'

export default function App() {
  const [balance, setBalance] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState(15);
  const [output, setOutput] = useState('');

  return (
    <>
      <h1>Mortgage Calculator</h1>
      <div className="input-group">
        <label htmlFor="balance">Loan Balance in $:</label>
        <input id="balance" data-testid="balance" type="number" placeholder="Loan Balance" value={balance} onChange = {(e) => setBalance(e.target.value)} />
      </div>
      <div className="input-group">
        <label htmlFor="rate">Interest Rate in %:</label>
        <input id="rate" data-testid="rate" type="number" step="0.01" placeholder="Interest Rate" value={rate} onChange = {(e) => setRate(e.target.value)} />
      </div>
      <div className="input-group">
        <label htmlFor="term">Loan Term:</label>
        <select id="term" data-testid="term" value={term} onChange= {(e) => setTerm(Number(e.target.value))}>
          <option value="15">15 years</option>
          <option value="30">30 years</option>
        </select>
      </div>
      <button data-testid="submit" onClick={()=>{
        const r = Number(rate) / 100 / 12;
        const n = term * 12;
        const monthlyPayment = (Number(balance) * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        if(isNaN(monthlyPayment) || !isFinite(monthlyPayment)) {
          setOutput('Please enter valid inputs');
          return;
        }
        setOutput(`$${monthlyPayment.toFixed(2)} is your payment`);
      }}>Calculate</button>
      <div id="output" data-testid="output">
        {output}
      </div>
    </>
  );
}
