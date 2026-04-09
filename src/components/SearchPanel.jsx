import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import {
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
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

  function handleModeChange(_event, nextMode) {
    if (nextMode) {
      onModeChange(nextMode)
    }
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
      <Stack component="form" spacing={2} onSubmit={onSubmit}>
        <Typography variant="h5" component="h2">
          Retrieval Search
        </Typography>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.2}>
          <TextField
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Find relevant context..."
            label="Query"
            fullWidth
          />

          <TextField
            select
            label="Search Type"
            value={searchType}
            onChange={(event) => onSearchTypeChange(event.target.value)}
            size="small"
            sx={{ minWidth: { xs: '100%', md: 180 } }}
          >
            <MenuItem value="cosine">cosine</MenuItem>
            <MenuItem value="euclidean">euclidean</MenuItem>
            <MenuItem value="hybrid">hybrid</MenuItem>
          </TextField>
        </Stack>

        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={handleModeChange}
          color="primary"
          aria-label="Search mode"
          sx={{ width: 'fit-content' }}
        >
          <ToggleButton value="documents">Documents</ToggleButton>
          <ToggleButton value="chunks">Chunks</ToggleButton>
        </ToggleButtonGroup>

        <Button type="submit" disabled={isBusy} variant="contained" startIcon={<SearchRoundedIcon />} sx={{ width: 'fit-content' }}>
          {modeLabel}
        </Button>
      </Stack>

      <Stack spacing={1.2} sx={{ mt: 2.5 }}>
        <Typography variant="h6" component="h3">
          {mode === 'documents' ? 'Document Matches' : 'Chunk Matches'}
        </Typography>

        {results.length === 0 && <Typography color="text.secondary">No results yet.</Typography>}

        {mode === 'documents' &&
          results.map((item) => (
            <Paper key={`doc-result-${item.id}`} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="start" spacing={1}>
                <Typography variant="subtitle2" fontWeight={700}>
                  Document #{item.id}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Score {scoreLabel(item.score)}
                </Typography>
              </Stack>
              <Typography sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>{item.content}</Typography>
            </Paper>
          ))}

        {mode === 'chunks' &&
          results.map((item) => (
            <Paper key={`chunk-result-${item.chunk_id}-${item.start_char}`} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="start" spacing={1}>
                <Typography variant="subtitle2" fontWeight={700}>
                  D{item.document_id} / C{item.chunk_id}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Score {scoreLabel(item.score)}
                </Typography>
              </Stack>
              <Typography sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>{item.content}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.6, display: 'block' }}>
                {item.start_char} - {item.end_char}
              </Typography>
            </Paper>
          ))}
      </Stack>
    </Paper>
  )
}

export default SearchPanel
