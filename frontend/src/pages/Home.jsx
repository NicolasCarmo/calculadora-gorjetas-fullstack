import { useEffect, useState } from "react";
import api from "../services/api";
import CalculatorForm from "../components/CalculatorForm";
import ResultCard from "../components/ResultCard";
import HistoryList from "../components/HistoryList";
import StatsCard from "../components/StatsCard";

function Home() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    totalCalculations: 0,
    totalTips: 0,
    averageTipPercentage: 0,
    averagePerPerson: 0
  });
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadHistory() {
    try {
      setHistoryLoading(true);
      const response = await api.get("/tips/history");
      setHistory(response.data);
    } catch {
      setError("Não foi possível carregar o histórico");
    } finally {
      setHistoryLoading(false);
    }
  }

  async function loadStats() {
    try {
      const response = await api.get("/tips/stats");
      setStats(response.data);
    } catch {
      setError("Não foi possível carregar as métricas");
    }
  }

  async function refreshData() {
    await loadHistory();
    await loadStats();
  }

  async function handleCalculate(data) {
    try {
      setLoading(true);
      setError("");

      const response = await api.post("/tips/calculate", data);

      setResult(response.data);
      await refreshData();
    } catch (error) {
      const message =
        error.response?.data?.message || "Não foi possível calcular a gorjeta";

      setError(message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      await api.delete(`/tips/history/${id}`);
      await refreshData();

      if (result?.id === id) {
        setResult(null);
      }
    } catch {
      setError("Não foi possível remover o item do histórico");
    }
  }

  async function handleClearHistory() {
    try {
      setError("");
      await api.delete("/tips/history");
      setResult(null);
      await refreshData();
    } catch {
      setError("Não foi possível limpar o histórico");
    }
  }

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <div>
          <span className="badge">Projeto Full Stack</span>
          <h1>TipSmart</h1>
          <p>
            Calculadora de gorjetas com React, Node.js, Express e SQLite.
          </p>
        </div>
      </section>

      <section className="content">
        <div className="left-column">
          <CalculatorForm onCalculate={handleCalculate} loading={loading} />

          {error && <p className="error-message">{error}</p>}
        </div>

        <div className="right-column">
          <StatsCard stats={stats} />

          <ResultCard result={result} />

          <HistoryList
            history={history}
            loading={historyLoading}
            onDelete={handleDelete}
            onClearHistory={handleClearHistory}
          />
        </div>
      </section>
    </main>
  );
}

export default Home;