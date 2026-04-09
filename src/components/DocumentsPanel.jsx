import { useState } from 'react'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { formatDate } from '../utils/formatters'

const DOCUMENT_PREVIEW_LIMIT = 420
const CHUNK_PREVIEW_LIMIT = 220

function truncateText(value, limit) {
  if (typeof value !== 'string') return ''
  if (value.length <= limit) return value
  return `${value.slice(0, limit).trimEnd()}...`
}

function StatusPill({ status }) {
  const colorByStatus = {
    completed: 'success',
    failed: 'error',
    processing: 'warning',
    pending: 'default',
  }

  return <Chip label={status} color={colorByStatus[status] || 'default'} size="small" variant="outlined" />
}

function DocumentsPanel({ documents, onRefresh, onClear, isBusy }) {
  const [expandedDocuments, setExpandedDocuments] = useState({})

  function toggleDocument(documentId) {
    setExpandedDocuments((previous) => ({
      ...previous,
      [documentId]: !previous[documentId],
    }))
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={1.2} sx={{ mb: 2 }}>
        <Typography variant="h5" component="h2">
          Documents
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button type="button" variant="outlined" onClick={onRefresh} disabled={isBusy} startIcon={<RefreshRoundedIcon />}>
            Reload
          </Button>
          <Button type="button" color="error" variant="outlined" onClick={onClear} disabled={isBusy} startIcon={<RestartAltRoundedIcon />}>
            Clear All
          </Button>
        </Stack>
      </Stack>

      {documents.length === 0 && <Typography color="text.secondary">No documents loaded.</Typography>}

      <Stack spacing={1.2}>
        {documents.map((document) => (
          <Paper key={document.id} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
            {(() => {
              const fullContent = document.content || ''
              const isExpandable = fullContent.length > DOCUMENT_PREVIEW_LIMIT
              const isExpanded = Boolean(expandedDocuments[document.id])
              const visibleContent = isExpanded ? fullContent : truncateText(fullContent, DOCUMENT_PREVIEW_LIMIT)

              return (
                <>
                  <Stack direction="row" alignItems="start" justifyContent="space-between" spacing={1}>
                    <Stack spacing={0.6}>
                      <Typography variant="subtitle1" fontWeight={700}>
                        Document #{document.id}
                      </Typography>
                      <Typography color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>
                        {visibleContent}
                      </Typography>
                      {isExpandable && (
                        <Button
                          variant="text"
                          size="small"
                          sx={{ width: 'fit-content', px: 0 }}
                          onClick={() => toggleDocument(document.id)}
                        >
                          {isExpanded ? 'Show less' : 'Show full text'}
                        </Button>
                      )}
                    </Stack>
                    <StatusPill status={document.index_status} />
                  </Stack>

                  <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Chunks: {document.chunks?.length || 0}
                    </Typography>
                    {document.created_at && (
                      <Typography variant="caption" color="text.secondary">
                        Created: {formatDate(document.created_at)}
                      </Typography>
                    )}
                  </Stack>

                  {!!document.chunks?.length && (
                    <Accordion disableGutters elevation={0} sx={{ mt: 1, border: 0, '&:before': { display: 'none' } }}>
                      <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>Show chunks</AccordionSummary>
                      <AccordionDetails sx={{ p: 0 }}>
                        <Stack spacing={1} sx={{ maxHeight: 420, overflowY: 'auto', pr: 0.5 }}>
                          {document.chunks.map((chunk) => (
                            <Paper key={chunk.id} variant="outlined" sx={{ p: 1.2, borderRadius: 2 }}>
                              <Stack direction="row" justifyContent="space-between" spacing={1}>
                                <Typography variant="subtitle2">Chunk #{chunk.id}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {chunk.start_char} - {chunk.end_char}
                                </Typography>
                              </Stack>
                              <Typography sx={{ mt: 0.6, whiteSpace: 'pre-wrap' }}>
                                {truncateText(chunk.content || '', CHUNK_PREVIEW_LIMIT)}
                              </Typography>
                            </Paper>
                          ))}
                        </Stack>
                      </AccordionDetails>
                    </Accordion>
                  )}
                </>
              )
            })()}
          </Paper>
        ))}
      </Stack>
    </Paper>
  )
}

export default DocumentsPanel
