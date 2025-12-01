import { useState, useEffect } from "react";

// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

export default function App() {
  const [baseCurr, setBaseCurr] = useState("USD");
  const [convCurr, setConvCurr] = useState("EUR");
  const [amount, setAmount] = useState(100);
  const [output, setOutput] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function getRates() {
      try {
        const res = await fetch(
          `https://api.frankfurter.app/latest?amount=${amount}&from=${baseCurr}&to=${convCurr}`,
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Problem fetching rates");

        const data = await res.json();
        setOutput(`${convCurr} ${data.rates[convCurr]}`);
      } catch (err) {
        if (err.name !== "AbortError") setOutput(err.message);
      }
    }

    getRates();
    return () => controller.abort();
  }, [baseCurr, convCurr, amount]);

  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <select value={baseCurr} onChange={(e) => setBaseCurr(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
        <option value="GBP">GBP</option>
      </select>
      <select value={convCurr} onChange={(e) => setConvCurr(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
        <option value="GBP">GBP</option>
      </select>
      <p>Current Rate: {output}</p>
    </div>
  );
}
