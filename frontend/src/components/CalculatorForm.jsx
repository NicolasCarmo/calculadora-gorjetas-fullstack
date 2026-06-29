import { useState } from "react";

function CalculatorForm({ onCalculate, loading }) {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState("10");
  const [peopleCount, setPeopleCount] = useState("1");

  function handleSubmit(event) {
    event.preventDefault();

    onCalculate({
      billAmount: Number(billAmount),
      tipPercentage: Number(tipPercentage),
      peopleCount: Number(peopleCount)
    });
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>Calcular gorjeta</h2>

      <label>
        Valor da conta
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Ex: 120.00"
          value={billAmount}
          onChange={(event) => setBillAmount(event.target.value)}
        />
      </label>

      <label>
        Porcentagem da gorjeta
        <input
          type="number"
          min="0"
          step="1"
          placeholder="Ex: 10"
          value={tipPercentage}
          onChange={(event) => setTipPercentage(event.target.value)}
        />
      </label>

      <div className="percentage-buttons">
        <button type="button" onClick={() => setTipPercentage("5")}>
          5%
        </button>
        <button type="button" onClick={() => setTipPercentage("10")}>
          10%
        </button>
        <button type="button" onClick={() => setTipPercentage("15")}>
          15%
        </button>
        <button type="button" onClick={() => setTipPercentage("20")}>
          20%
        </button>
      </div>

      <label>
        Quantidade de pessoas
        <input
          type="number"
          min="1"
          step="1"
          placeholder="Ex: 3"
          value={peopleCount}
          onChange={(event) => setPeopleCount(event.target.value)}
        />
      </label>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? "Calculando..." : "Calcular gorjeta"}
      </button>
    </form>
  );
}

export default CalculatorForm;