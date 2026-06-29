function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value || 0);
}

function formatDate(value) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}

function HistoryList({ history, loading, onDelete, onClearHistory }) {
  return (
    <section className="card history-card">
      <div className="history-header">
        <div>
          <h2>Histórico</h2>
          <span>{history.length} cálculo(s)</span>
        </div>

        {history.length > 0 && (
          <button
            className="clear-history-button"
            type="button"
            onClick={onClearHistory}
          >
            Limpar tudo
          </button>
        )}
      </div>

      {loading && <p className="muted">Carregando histórico...</p>}

      {!loading && history.length === 0 && (
        <p className="muted">Nenhum cálculo salvo ainda.</p>
      )}

      {!loading && history.length > 0 && (
        <div className="history-list">
          {history.map((item) => (
            <article className="history-item" key={item.id}>
              <div>
                <strong>{formatCurrency(item.totalAmount)}</strong>
                <span>
                  Conta {formatCurrency(item.billAmount)} · {item.tipPercentage}%
                  · {item.peopleCount} pessoa(s)
                </span>
                <small>{formatDate(item.createdAt)}</small>
              </div>

              <button type="button" onClick={() => onDelete(item.id)}>
                Apagar
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default HistoryList;