import { scoreLabel } from '../utils/formatters'

function RagPanel({
  query,
  onQueryChange,
  searchType,
  onSearchTypeChange,
  rerank,
  onRerankChange,
  rerankThreshold,
  onRerankThresholdChange,
  hyde,
  onHydeChange,
  decompose,
  onDecomposeChange,
  result,
  onSubmit,
  isBusy,
}) {
  return (
    <section className="panel">
      <h2>RAG Answer</h2>
      <form onSubmit={onSubmit} className="stack">
        <label className="field">
          <span>Query</span>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Ask a grounded question..."
          />
        </label>

        <div className="grid rag-options">
          <label className="field compact">
            <span>Search Type</span>
            <select value={searchType} onChange={(event) => onSearchTypeChange(event.target.value)}>
              <option value="cosine">cosine</option>
              <option value="euclidean">euclidean</option>
              <option value="hybrid">hybrid</option>
            </select>
          </label>
          <label className="field compact">
            <span>Rerank Threshold</span>
            <input
              type="number"
              min="1"
              value={rerankThreshold}
              onChange={(event) => onRerankThresholdChange(event.target.value)}
            />
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={rerank} onChange={(event) => onRerankChange(event.target.checked)} />
            <span>Rerank</span>
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={hyde} onChange={(event) => onHydeChange(event.target.checked)} />
            <span>HyDE</span>
          </label>
          <label className="checkbox">
            <input type="checkbox" checked={decompose} onChange={(event) => onDecomposeChange(event.target.checked)} />
            <span>Decompose</span>
          </label>
        </div>

        <button type="submit" disabled={isBusy}>
          Run RAG
        </button>
      </form>

      {result && (
        <div className="rag-result">
          <h3>Answer</h3>
          <p className="answer">{result.answer}</p>
          <h3>Sources</h3>
          {typeof result.sources === 'string' && <p>{result.sources}</p>}
          {Array.isArray(result.sources) && result.sources.length === 0 && (
            <p className="muted">No sources returned.</p>
          )}
          {Array.isArray(result.sources) &&
            result.sources.map((source) => (
              <article key={`source-${source.chunk_id}-${source.start_char}`} className="result-item">
                <header>
                  <strong>
                    D{source.document_id} / C{source.chunk_id}
                  </strong>
                  <span className="score">{scoreLabel(source.score)}</span>
                </header>
                <p>{source.content}</p>
                <small>
                  {source.start_char} - {source.end_char}
                </small>
              </article>
            ))}

        </div>
      )}
    </section>
  )
}

export default RagPanel
