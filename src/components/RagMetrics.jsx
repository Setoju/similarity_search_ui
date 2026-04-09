const PHASE_LABELS = {
  embedding_generation: 'Embedding Generation',
  retrieval: 'Retrieval',
  reranking: 'Reranking',
  llm_generation: 'LLM Generation',
}

function phaseLabel(phaseKey) {
  return PHASE_LABELS[phaseKey] || phaseKey.replaceAll('_', ' ')
}

function formatNumber(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0'
  return number.toLocaleString()
}

function formatLatencyMs(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0 ms'
  return `${number.toFixed(2)} ms`
}

function formatClock(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleTimeString()
}

function RagMetrics({ metrics, history = [], onClearHistory }) {
  const hasMetrics = !!metrics && typeof metrics === 'object'
  const phases = hasMetrics && metrics.phases && typeof metrics.phases === 'object' ? Object.entries(metrics.phases) : []
  const totalTokens = Number(metrics?.total_tokens || 0)
  const totalLatencyMs = Number(metrics?.total_latency_ms || 0)

  return (
    <section className="panel metrics-panel" aria-label="RAG performance metrics">
      <div className="panel-title-row">
        <h2>Metrics</h2>
        <div className="panel-actions">
          <button type="button" onClick={onClearHistory} disabled={history.length === 0}>
            Clear History
          </button>
        </div>
      </div>

      {!hasMetrics && <p className="muted">Run RAG once to capture metrics.</p>}

      {hasMetrics && (
        <>
          <div className="metrics-grid compact">
            <article className="metric-card">
              <span className="metric-label">Total Latency</span>
              <strong>{formatLatencyMs(totalLatencyMs)}</strong>
            </article>
            <article className="metric-card">
              <span className="metric-label">Total Tokens</span>
              <strong>{formatNumber(totalTokens)}</strong>
            </article>
            <article className="metric-card">
              <span className="metric-label">Tracked Phases</span>
              <strong>{formatNumber(phases.length)}</strong>
            </article>
          </div>

          <div className="metrics-table-wrap">
            <table className="metrics-table">
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Latency</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {phases.length === 0 && (
                  <tr>
                    <td colSpan={3} className="muted">
                      No phase metrics returned.
                    </td>
                  </tr>
                )}
                {phases.map(([phaseKey, phaseValue]) => {
                  const inputTokens = Number(phaseValue?.input_tokens || 0)
                  const outputTokens = Number(phaseValue?.output_tokens || 0)
                  const phaseTotalTokens = Number(phaseValue?.total_tokens || inputTokens + outputTokens)

                  return (
                    <tr key={phaseKey}>
                      <td>{phaseLabel(phaseKey)}</td>
                      <td>{formatLatencyMs(phaseValue?.latency_ms)}</td>
                      <td>{formatNumber(phaseTotalTokens)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      <div className="history-block">
        <h3>History</h3>
        {history.length === 0 && <p className="muted">No historical runs yet.</p>}

        {history.length > 0 && (
          <>
            <div className="history-list">
              {history.slice(0, 8).map((entry, index) => (
                <article key={entry.id} className="history-item">
                  <header>
                    <strong>Run {history.length - index}</strong>
                    <small>{formatClock(entry.createdAt)}</small>
                  </header>
                  <p className="muted">{entry.query || 'No query recorded'}</p>
                  <small>
                    {formatLatencyMs(entry.metrics?.total_latency_ms)} / {formatNumber(entry.metrics?.total_tokens)} tokens
                  </small>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default RagMetrics
