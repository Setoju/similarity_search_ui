function HeaderBar({ apiBase, onApiBaseChange, isBusy, lastAction, onRefresh }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Semantic Embeddings API</p>
        <h1>RAG Console</h1>
        <p className="subtitle">Ingest content, run retrieval, and inspect grounded answers.</p>
      </div>
      <div className="topbar-actions">
        <label className="field compact">
          <span>Base URL</span>
          <input
            value={apiBase}
            onChange={(event) => onApiBaseChange(event.target.value)}
            placeholder="/api"
          />
        </label>
        <button type="button" onClick={onRefresh} disabled={isBusy}>
          Refresh Data
        </button>
      </div>
      <p className="muted action-state">{isBusy ? 'Working...' : lastAction}</p>
    </header>
  )
}

export default HeaderBar
