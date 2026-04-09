import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { Box, Button, Paper, Stack, Typography } from '@mui/material'

const STATUS_ITEMS = [
  { key: 'pending', label: 'Pending' },
  { key: 'processing', label: 'Processing' },
  { key: 'completed', label: 'Completed' },
  { key: 'failed', label: 'Failed' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'total', label: 'Total' },
]

function StatusOverview({ indexStatus, onRefresh, isBusy }) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.2}
        alignItems={{ sm: 'center' }}
        sx={{ mb: 2 }}
      >
        <Typography variant="h5" component="h2">
          Index Status
        </Typography>
        <Button
          type="button"
          variant="outlined"
          onClick={onRefresh}
          disabled={isBusy}
          startIcon={<RefreshRoundedIcon />}
          sx={{ ml: { sm: 'auto' }, alignSelf: { xs: 'flex-start', sm: 'center' } }}
        >
          Reload
        </Button>
      </Stack>

      {!indexStatus && <Typography color="text.secondary">No status loaded yet.</Typography>}

      {indexStatus && (
        <Box
          sx={{
            display: 'grid',
            gap: 1,
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(3, minmax(0, 1fr))',
            },
          }}
        >
          {STATUS_ITEMS.map((item) => (
            <Paper
              key={item.key}
              variant="outlined"
              sx={{
                p: 1.2,
                borderRadius: 2,
                bgcolor: 'rgba(255, 255, 255, 0.45)',
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {item.label}
              </Typography>
              <Typography variant="h6" component="strong">
                {indexStatus[item.key] ?? 0}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}
    </Paper>
  )
}

export default StatusOverview
