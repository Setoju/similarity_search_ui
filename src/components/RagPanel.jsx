import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import {
  Button,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
  Tooltip,
} from '@mui/material'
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
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
      <Stack component="form" onSubmit={onSubmit} spacing={2}>
        <Typography variant="h5" component="h2">
          RAG Answer
        </Typography>

        <TextField
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Ask a grounded question..."
          label="Query"
          fullWidth
        />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.2}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          }}
        >
          <TextField
            select
            label="Search Type"
            value={searchType}
            onChange={(event) => onSearchTypeChange(event.target.value)}
            size="small"
          >
            <MenuItem value="cosine">cosine</MenuItem>
            <MenuItem value="euclidean">euclidean</MenuItem>
            <MenuItem value="hybrid">hybrid</MenuItem>
          </TextField>

          <TextField
            type="number"
            inputProps={{ min: 1 }}
            value={rerankThreshold}
            onChange={(event) => onRerankThresholdChange(event.target.value)}
            size="small"
            label="Rerank Threshold"
          />
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <Tooltip describeChild title="Let LLM generate a relevance score to rerank retrieved results">
            <FormControlLabel
              control={<Switch checked={rerank} onChange={(event) => onRerankChange(event.target.checked)} />}
              label="Rerank"
            />
          </Tooltip>
          <Tooltip describeChild title="Generate hypothetical documents to enhance retrieval for hard queries">
            <FormControlLabel
              control={<Switch checked={hyde} onChange={(event) => onHydeChange(event.target.checked)} />}
              label="HyDE"
            />
          </Tooltip>
          <Tooltip describeChild title="Decompose the query into sub-queries for better retrieval">
             <FormControlLabel
              control={<Switch checked={decompose} onChange={(event) => onDecomposeChange(event.target.checked)} />}
              label="Decompose"
            />
          </Tooltip>
        </Stack>

        <Button type="submit" disabled={isBusy} variant="contained" startIcon={<AutoAwesomeRoundedIcon />} sx={{ width: 'fit-content' }}>
          Run RAG
        </Button>
      </Stack>

      {result && (
        <Stack spacing={1.2} sx={{ mt: 2.4 }}>
          <Typography variant="h6" component="h3">
            Answer
          </Typography>
          <Paper variant="outlined" sx={{ p: 1.4, borderRadius: 2 }}>
            <Typography sx={{ whiteSpace: 'pre-wrap' }}>{result.answer}</Typography>
          </Paper>

          <Typography variant="h6" component="h3" sx={{ mt: 0.8 }}>
            Sources
          </Typography>

          {typeof result.sources === 'string' && <Typography>{result.sources}</Typography>}
          {Array.isArray(result.sources) && result.sources.length === 0 && (
            <Typography color="text.secondary">No sources returned.</Typography>
          )}

          {Array.isArray(result.sources) &&
            result.sources.map((source) => (
              <Paper key={`source-${source.chunk_id}-${source.start_char}`} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="start" spacing={1}>
                  <Typography variant="subtitle2" fontWeight={700}>
                    D{source.document_id} / C{source.chunk_id}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Score {scoreLabel(source.score)}
                  </Typography>
                </Stack>
                <Typography sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>{source.content}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.6, display: 'block' }}>
                  {source.start_char} - {source.end_char}
                </Typography>
              </Paper>
            ))}
        </Stack>
      )}
    </Paper>
  )
}

export default RagPanel
