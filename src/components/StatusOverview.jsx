function StatusOverview({ indexStatus, onRefresh, isBusy }) {
  return (
    <article className="panel">
      <div className="panel-title-row">
        <h2>Index Status</h2>
        <button type="button" onClick={onRefresh} disabled={isBusy}>
          Reload
        </button>
      </div>
      {!indexStatus && <p className="muted">No status loaded yet.</p>}
      {indexStatus && (
        <div className="status-grid">
          <div>
            <span className="label">Pending</span>
            <strong>{indexStatus.pending}</strong>
          </div>
          <div>
            <span className="label">Processing</span>
            <strong>{indexStatus.processing}</strong>
          </div>
          <div>
            <span className="label">Completed</span>
            <strong>{indexStatus.completed}</strong>
          </div>
          <div>
            <span className="label">Failed</span>
            <strong>{indexStatus.failed}</strong>
          </div>
          <div>
            <span className="label">In Progress</span>
            <strong>{indexStatus.in_progress}</strong>
          </div>
          <div>
            <span className="label">Total</span>
            <strong>{indexStatus.total}</strong>
          </div>
        </div>
      )}
    </article>
  )
}

export default StatusOverview
