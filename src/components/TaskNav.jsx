const NAV_ITEMS = [
  { id: 'ingest', label: 'Ingest' },
  { id: 'search', label: 'Search' },
  { id: 'rag', label: 'RAG' },
  { id: 'docs', label: 'Documents' },
]

function TaskNav({ activeView, onChange }) {
  return (
    <nav className="task-nav" aria-label="Primary workflow navigation">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={activeView === item.id ? 'task-tab active' : 'task-tab'}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

export default TaskNav
