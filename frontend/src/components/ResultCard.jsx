function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value || 0);
}

function ResultCard({ result }) {
  if (!result) {
    return (
      <section className="card result-card empty-result">
        <h2>Resultado</h2>
        <p>Preencha os dados para visualizar o cálculo.</p>
      </section>
    );
  }

  return (
    <section className="card result-card">
      <h2>Resultado</h2>

      <div className="result-grid">
        <div>
          <span>Conta</span>
          <strong>{formatCurrency(result.billAmount)}</strong>
        </div>

        <div>
          <span>Gorjeta</span>
          <strong>{formatCurrency(result.tipAmount)}</strong>
        </div>

        <div>
          <span>Total</span>
          <strong>{formatCurrency(result.totalAmount)}</strong>
        </div>

        <div>
          <span>Por pessoa</span>
          <strong>{formatCurrency(result.amountPerPerson)}</strong>
        </div>
      </div>
    </section>
  );
}

export default ResultCard;