function DocumentComposer({ value, onChange, onSubmit, isBusy }) {
  return (
    <article className="panel">
      <h2>Add Document</h2>
      <form onSubmit={onSubmit} className="stack">
        <label className="field">
          <span>Content</span>
          <textarea
            rows={8}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Paste document text here..."
          />
        </label>
        <button type="submit" disabled={isBusy}>
          Create and Index
        </button>
      </form>
    </article>
  )
}

export default DocumentComposer
