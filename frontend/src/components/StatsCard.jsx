function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value || 0);
}

function StatsCard({ stats }) {
  return (
    <section className="card stats-card">
      <h2>Métricas</h2>

      <div className="stats-grid">
        <div>
          <span>Cálculos</span>
          <strong>{stats.totalCalculations}</strong>
        </div>

        <div>
          <span>Gorjetas</span>
          <strong>{formatCurrency(stats.totalTips)}</strong>
        </div>

        <div>
          <span>Média</span>
          <strong>{stats.averageTipPercentage}%</strong>
        </div>

        <div>
          <span>Por pessoa</span>
          <strong>{formatCurrency(stats.averagePerPerson)}</strong>
        </div>
      </div>
    </section>
  );
}

export default StatsCard;