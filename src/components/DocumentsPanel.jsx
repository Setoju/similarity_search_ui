import { formatDate } from '../utils/formatters'

function StatusPill({ status }) {
  return <span className={`pill pill-${status}`}>{status}</span>
}

function DocumentsPanel({ documents, onRefresh, onClear, isBusy }) {
  return (
    <section className="panel">
      <div className="panel-title-row">
        <h2>Documents</h2>
        <div className="panel-actions">
          <button type="button" onClick={onRefresh} disabled={isBusy}>
            Reload
          </button>
          <button type="button" onClick={onClear} disabled={isBusy} className="danger">
            Clear All
          </button>
        </div>
      </div>

      {documents.length === 0 && <p className="muted">No documents loaded.</p>}
      {documents.map((document) => (
        <article key={document.id} className="document-card">
          <header>
            <div>
              <strong>Document #{document.id}</strong>
              <p className="muted">{document.content}</p>
            </div>
            <StatusPill status={document.index_status} />
          </header>
          <div className="meta-row">
            <small>Chunks: {document.chunks?.length || 0}</small>
            {document.created_at && <small>Created: {formatDate(document.created_at)}</small>}
          </div>
          {!!document.chunks?.length && (
            <details>
              <summary>Show chunks</summary>
              <div className="chunk-list">
                {document.chunks.map((chunk) => (
                  <article key={chunk.id} className="result-item compact">
                    <header>
                      <strong>Chunk #{chunk.id}</strong>
                      <small>
                        {chunk.start_char} - {chunk.end_char}
                      </small>
                    </header>
                    <p>{chunk.content}</p>
                  </article>
                ))}
              </div>
            </details>
          )}
        </article>
      ))}
    </section>
  )
}

export default DocumentsPanel
