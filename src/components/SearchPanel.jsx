import { scoreLabel } from '../utils/formatters'

function SearchPanel({
  query,
  onQueryChange,
  searchType,
  onSearchTypeChange,
  mode,
  onModeChange,
  results,
  onSubmit,
  isBusy,
}) {
  const modeLabel = mode === 'documents' ? 'Document Search' : 'Chunk Search'

  return (
    <section className="panel">
      <h2>Retrieval Search</h2>
      <form className="stack" onSubmit={onSubmit}>
        <div className="search-form">
          <label className="field grow">
            <span>Query</span>
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Find relevant context..."
            />
          </label>
          <label className="field compact">
            <span>Search Type</span>
            <select value={searchType} onChange={(event) => onSearchTypeChange(event.target.value)}>
              <option value="cosine">cosine</option>
              <option value="euclidean">euclidean</option>
              <option value="hybrid">hybrid</option>
            </select>
          </label>
        </div>

        <div className="mode-switch" role="radiogroup" aria-label="Search mode">
          <button
            type="button"
            className={mode === 'documents' ? 'mode-btn active' : 'mode-btn'}
            onClick={() => onModeChange('documents')}
          >
            Documents
          </button>
          <button
            type="button"
            className={mode === 'chunks' ? 'mode-btn active' : 'mode-btn'}
            onClick={() => onModeChange('chunks')}
          >
            Chunks
          </button>
        </div>

        <button type="submit" disabled={isBusy}>
          {modeLabel}
        </button>
      </form>

      <div className="results">
        <h3>{mode === 'documents' ? 'Document Matches' : 'Chunk Matches'}</h3>
        {results.length === 0 && <p className="muted">No results yet.</p>}
        {mode === 'documents' &&
          results.map((item) => (
            <article key={`doc-result-${item.id}`} className="result-item">
              <header>
                <strong>Document #{item.id}</strong>
                <span className="score">{scoreLabel(item.score)}</span>
              </header>
              <p>{item.content}</p>
            </article>
          ))}
        {mode === 'chunks' &&
          results.map((item) => (
            <article key={`chunk-result-${item.chunk_id}-${item.start_char}`} className="result-item">
              <header>
                <strong>
                  D{item.document_id} / C{item.chunk_id}
                </strong>
                <span className="score">{scoreLabel(item.score)}</span>
              </header>
              <p>{item.content}</p>
              <small>
                {item.start_char} - {item.end_char}
              </small>
            </article>
          ))}
      </div>
    </section>
  )
}

export default SearchPanel
