import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import FindInPageOutlinedIcon from '@mui/icons-material/FindInPageOutlined'
import PsychologyAltOutlinedIcon from '@mui/icons-material/PsychologyAltOutlined'
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined'
import { Paper, Tab, Tabs } from '@mui/material'

const NAV_ITEMS = [
  { id: 'ingest', label: 'Ingest', icon: <UploadFileOutlinedIcon fontSize="small" /> },
  { id: 'search', label: 'Search', icon: <FindInPageOutlinedIcon fontSize="small" /> },
  { id: 'rag', label: 'RAG', icon: <PsychologyAltOutlinedIcon fontSize="small" /> },
  { id: 'docs', label: 'Documents', icon: <DescriptionOutlinedIcon fontSize="small" /> },
]

function TaskNav({ activeView, onChange }) {
  function handleChange(_event, newValue) {
    if (newValue && newValue !== activeView) {
      onChange(newValue)
    }
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        px: 1,
        py: 0.8,
        borderRadius: 3,
        position: 'sticky',
        top: { xs: 8, md: 12 },
        zIndex: 10,
      }}
    >
      <Tabs
        value={activeView}
        onChange={handleChange}
        variant="fullWidth"
        aria-label="Task navigation"
      >
        {NAV_ITEMS.map((item) => (
          <Tab
            key={item.id}
            value={item.id}
            label={item.label}
            icon={item.icon}
            iconPosition="start"
            sx={{
              minHeight: 44,
              borderRadius: 2,
              px: 1.5,
              minWidth: 0,
              maxWidth: 'none',
              fontWeight: 600,
            }}
          />
        ))}
      </Tabs>
    </Paper>
  )
}

export default TaskNav
