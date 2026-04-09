import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import {
  Box,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'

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
    <Paper
      variant="outlined"
      aria-label="RAG performance metrics"
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: 3,
        position: { lg: 'sticky' },
        top: { lg: 14 },
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="h5" component="h2">
          Metrics
        </Typography>
        <Button
          type="button"
          variant="outlined"
          onClick={onClearHistory}
          disabled={history.length === 0}
          startIcon={<DeleteOutlineRoundedIcon />}
          sx={{ ml: 1 }}
        >
          Clear History
        </Button>
      </Stack>

      {!hasMetrics && <Typography color="text.secondary">Run RAG once to capture metrics.</Typography>}

      {hasMetrics && (
        <Stack spacing={1.4}>
          <Box
            sx={{
              display: 'grid',
              gap: 1,
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(3, minmax(0, 1fr))',
              },
            }}
          >
            <Paper variant="outlined" sx={{ p: 1.1, borderRadius: 2 }}>
              <Typography variant="caption" color="text.secondary">
                Total Latency
              </Typography>
              <Typography variant="h6" component="strong" sx={{ display: 'block' }}>
                {formatLatencyMs(totalLatencyMs)}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 1.1, borderRadius: 2 }}>
              <Typography variant="caption" color="text.secondary">
                Total Tokens
              </Typography>
              <Typography variant="h6" component="strong" sx={{ display: 'block' }}>
                {formatNumber(totalTokens)}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 1.1, borderRadius: 2 }}>
              <Typography variant="caption" color="text.secondary">
                Tracked Phases
              </Typography>
              <Typography variant="h6" component="strong" sx={{ display: 'block' }}>
                {formatNumber(phases.length)}
              </Typography>
            </Paper>
          </Box>

          <Paper variant="outlined" sx={{ borderRadius: 2, overflowX: 'auto' }}>
            <Table size="small" aria-label="Metrics by phase">
              <TableHead>
                <TableRow>
                  <TableCell>Phase</TableCell>
                  <TableCell>Latency</TableCell>
                  <TableCell>Tokens</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {phases.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3}>
                      <Typography color="text.secondary">No phase metrics returned.</Typography>
                    </TableCell>
                  </TableRow>
                )}

                {phases.map(([phaseKey, phaseValue]) => {
                  const inputTokens = Number(phaseValue?.input_tokens || 0)
                  const outputTokens = Number(phaseValue?.output_tokens || 0)
                  const phaseTotalTokens = Number(phaseValue?.total_tokens || inputTokens + outputTokens)

                  return (
                    <TableRow key={phaseKey}>
                      <TableCell>{phaseLabel(phaseKey)}</TableCell>
                      <TableCell>{formatLatencyMs(phaseValue?.latency_ms)}</TableCell>
                      <TableCell>{formatNumber(phaseTotalTokens)}</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Paper>
        </Stack>
      )}

      <Box sx={{ mt: 2.2, pt: 2, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
        <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
          History
        </Typography>
        {history.length === 0 && <Typography color="text.secondary">No historical runs yet.</Typography>}

        {history.length > 0 && (
          <Stack spacing={1}>
            {history.slice(0, 8).map((entry, index) => (
              <Paper key={entry.id} variant="outlined" sx={{ p: 1.2, borderRadius: 2 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                  <Typography variant="subtitle2">Run {history.length - index}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatClock(entry.createdAt)}
                  </Typography>
                </Stack>
                <Typography color="text.secondary" sx={{ mt: 0.6 }}>
                  {entry.query || 'No query recorded'}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.6, display: 'block' }}>
                  {formatLatencyMs(entry.metrics?.total_latency_ms)} / {formatNumber(entry.metrics?.total_tokens)} tokens
                </Typography>
              </Paper>
            ))}
          </Stack>
        )}
      </Box>
    </Paper>
  )
}

export default RagMetrics
