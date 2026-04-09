import SendRoundedIcon from '@mui/icons-material/SendRounded'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'

function DocumentComposer({ value, onChange, onSubmit, isBusy }) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
      <Stack component="form"
      spacing={2}
      onSubmit={(e) => {
        e.preventDefault()
        if (!value.trim()) return
        onSubmit(value)
      }}
      >
        <Typography variant="h5" component="h2">
          Add Document
        </Typography>
        <TextField
          multiline
          minRows={8}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste document text here..."
          label="Content"
          fullWidth
        />
        <Button type="submit" variant="contained" disabled={isBusy} startIcon={<SendRoundedIcon />}>
          Create and Index
        </Button>
      </Stack>
    </Paper>
  )
}

export default DocumentComposer
