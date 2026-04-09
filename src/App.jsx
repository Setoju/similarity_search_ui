import { useEffect, useMemo, useState } from 'react'
import HeaderBar from './components/HeaderBar'
import TaskNav from './components/TaskNav'
import DocumentComposer from './components/DocumentComposer'
import StatusOverview from './components/StatusOverview'
import SearchPanel from './components/SearchPanel'
import RagPanel from './components/RagPanel'
import RagMetrics from './components/RagMetrics'
import DocumentsPanel from './components/DocumentsPanel'
import { Alert, Box, Container, Fade } from '@mui/material'

const DEFAULT_API_BASE = '/api'

function App() {
  const [apiBase, setApiBase] = useState(DEFAULT_API_BASE)
  const [isBusy, setIsBusy] = useState(false)
  const [error, setError] = useState('')
  const [lastAction, setLastAction] = useState('No requests yet')

  const [documents, setDocuments] = useState([])
  const [indexStatus, setIndexStatus] = useState(null)
  const [documentContent, setDocumentContent] = useState('')

  const [searchQuery, setSearchQuery] = useState('')
  const [searchType, setSearchType] = useState('cosine')
  const [searchMode, setSearchMode] = useState('documents')
  const [documentSearchResults, setDocumentSearchResults] = useState([])
  const [chunkSearchResults, setChunkSearchResults] = useState([])

  const [ragQuery, setRagQuery] = useState('')
  const [ragSearchType, setRagSearchType] = useState('cosine')
  const [rerank, setRerank] = useState(false)
  const [rerankThreshold, setRerankThreshold] = useState(5)
  const [hyde, setHyde] = useState(false)
  const [decompose, setDecompose] = useState(false)
  const [ragResult, setRagResult] = useState(null)
  const [metricsHistory, setMetricsHistory] = useState([])
  const [activeView, setActiveView] = useState('search')

  const normalizedBase = useMemo(() => apiBase.replace(/\/$/, ''), [apiBase])

  const activeSearchResults = searchMode === 'documents' ? documentSearchResults : chunkSearchResults

  async function request(path, options = {}) {
    setIsBusy(true)
    setError('')
    const method = options.method || 'GET'

    try {
      const response = await fetch(`${normalizedBase}${path}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
      })

      let payload = null
      try {
        payload = await response.json()
      } catch {
        payload = null
      }

      if (!response.ok) {
        const message = payload?.error || `Request failed (${response.status})`
        throw new Error(message)
      }

      setLastAction(`${method} ${path} at ${new Date().toLocaleTimeString()}`)
      return payload
    } catch (requestError) {
      setError(requestError.message || 'Unknown network error')
      throw requestError
    } finally {
      setIsBusy(false)
    }
  }

  async function loadDocuments() {
    const data = await request('/documents')
    setDocuments(Array.isArray(data) ? data : [])
  }

  async function loadIndexStatus() {
    const data = await request('/documents/index_status')
    setIndexStatus(data)
  }

  async function createDocument(event) {
    event.preventDefault()
    if (!documentContent.trim()) {
      setError('Document content is required')
      return
    }

    await request('/documents', {
      method: 'POST',
      body: {
        document: {
          content: documentContent,
        },
      },
    })

    setDocumentContent('')
    await Promise.all([loadDocuments(), loadIndexStatus()])
  }

  async function refreshData() {
    await Promise.all([loadDocuments(), loadIndexStatus()])
  }

  async function runSearch(event) {
    event.preventDefault()
    if (!searchQuery.trim()) {
      setError('Search query is required')
      return
    }

    const path = searchMode === 'documents' ? '/documents/search' : '/documents/chunk_search'

    const data = await request(path, {
      method: 'POST',
      body: {
        query: searchQuery,
        search_type: searchType,
      },
    })

    if (searchMode === 'documents') {
      setDocumentSearchResults(Array.isArray(data) ? data : [])
      return
    }

    setChunkSearchResults(Array.isArray(data) ? data : [])
  }

  async function runRag(event) {
    event.preventDefault()
    if (!ragQuery.trim()) {
      setError('RAG query is required')
      return
    }

    const data = await request('/documents/rag', {
      method: 'POST',
      body: {
        query: ragQuery,
        search_type: ragSearchType,
        rerank,
        rerank_threshold: Number(rerankThreshold),
        hyde,
        decompose,
        track_metrics: true,
      },
    })

    setRagResult(data)

    if (data?.metrics) {
      const historyEntry = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        query: ragQuery.trim(),
        metrics: data.metrics,
      }

      setMetricsHistory((previous) => [historyEntry, ...previous].slice(0, 20))
    }
  }

  async function clearDocuments() {
    await request('/documents/clear', { method: 'DELETE' })
    setDocuments([])
    setDocumentSearchResults([])
    setChunkSearchResults([])
    setRagResult(null)
    await loadIndexStatus()
  }

  useEffect(() => {
    refreshData().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Box component="main" sx={{ minHeight: '100dvh', py: { xs: 2, md: 4 } }}>
      <Container maxWidth="xl" sx={{ display: 'grid', gap: 2.5 }}>
        <HeaderBar
          apiBase={apiBase}
          onApiBaseChange={setApiBase}
          isBusy={isBusy}
          lastAction={lastAction}
          onRefresh={refreshData}
        />

        <Fade in={Boolean(error)} unmountOnExit>
          <Alert severity="error" onClose={() => setError('')}>
            {error}
          </Alert>
        </Fade>

        <TaskNav activeView={activeView} onChange={setActiveView} />

        {activeView === 'ingest' && (
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(2, minmax(0, 1fr))',
              },
            }}
          >
            <DocumentComposer
              value={documentContent}
              onChange={setDocumentContent}
              onSubmit={createDocument}
              isBusy={isBusy}
            />
            <StatusOverview indexStatus={indexStatus} onRefresh={loadIndexStatus} isBusy={isBusy} />
          </Box>
        )}

        {activeView === 'search' && (
          <SearchPanel
            query={searchQuery}
            onQueryChange={setSearchQuery}
            searchType={searchType}
            onSearchTypeChange={setSearchType}
            mode={searchMode}
            onModeChange={setSearchMode}
            results={activeSearchResults}
            onSubmit={runSearch}
            isBusy={isBusy}
          />
        )}

        {activeView === 'rag' && (
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              alignItems: 'start',
              gridTemplateColumns: {
                xs: '1fr',
                lg: 'minmax(0, 1.5fr) minmax(320px, 1fr)',
              },
            }}
          >
            <RagPanel
              query={ragQuery}
              onQueryChange={setRagQuery}
              searchType={ragSearchType}
              onSearchTypeChange={setRagSearchType}
              rerank={rerank}
              onRerankChange={setRerank}
              rerankThreshold={rerankThreshold}
              onRerankThresholdChange={setRerankThreshold}
              hyde={hyde}
              onHydeChange={setHyde}
              decompose={decompose}
              onDecomposeChange={setDecompose}
              result={ragResult}
              onSubmit={runRag}
              isBusy={isBusy}
            />
            <RagMetrics
              metrics={ragResult?.metrics}
              history={metricsHistory}
              onClearHistory={() => setMetricsHistory([])}
            />
          </Box>
        )}

        {activeView === 'docs' && (
          <DocumentsPanel
            documents={documents}
            onRefresh={loadDocuments}
            onClear={clearDocuments}
            isBusy={isBusy}
          />
        )}
      </Container>
    </Box>
  )
}

export default App
