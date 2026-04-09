import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { Box, Button, Chip, LinearProgress, Paper, Stack, TextField, Typography } from '@mui/material'

function HeaderBar({ apiBase, onApiBaseChange, isBusy, lastAction, onRefresh }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 3,
        position: 'relative',
        overflow: 'hidden',
        backgroundImage:
          'linear-gradient(120deg, rgba(31, 75, 54, 0.08) 0%, rgba(200, 116, 30, 0.06) 45%, rgba(255, 255, 255, 0.5) 100%)',
      }}
    >
      <Stack direction={{ xs: 'column', md: 'row' }} gap={2.2} justifyContent="space-between" alignItems="end">
        <Box sx={{ width: '100%' }}>
          <Typography variant="overline" color="text.secondary">
            Semantic Embeddings API
          </Typography>
          <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' }, mb: 0.75 }}>
            RAG Console
          </Typography>
          <Typography color="text.secondary">
            Ingest content, run retrieval, and inspect grounded answers.
          </Typography>
          <Chip
            variant="outlined"
            label={lastAction}
            size="small"
            sx={{
              mt: 1.6,
              maxWidth: '100%',
              '& .MuiChip-label': {
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: 'block',
              },
            }}
          />
        </Box>

        <Stack direction="column" gap={1.2} sx={{ width: { xs: '100%', md: 260 } }}>
          <TextField
            size="small"
            label="Base URL"
            value={apiBase}
            onChange={(event) => onApiBaseChange(event.target.value)}
            placeholder="/api"
            sx={{ width: '100%' }}
          />
          <Button
            type="button"
            variant="contained"
            color="primary"
            startIcon={<RefreshRoundedIcon />}
            onClick={onRefresh}
            disabled={isBusy}
            sx={{ minHeight: 40, width: '100%', mt: 1 }}
          >
            Refresh Data
          </Button>
        </Stack>
      </Stack>

      {isBusy && <LinearProgress sx={{ mt: 2, borderRadius: 999 }} />}
    </Paper>
  )
}

export default HeaderBar
