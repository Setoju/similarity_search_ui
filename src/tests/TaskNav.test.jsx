import TaskNav from '../components/TaskNav'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('TaskNav', () => {
    it('renders the tablist', () => {
        render(<TaskNav activeView="search" onChange={() => {}} />)

        expect(screen.getByRole('tablist', { name: /task navigation/i })).toBeInTheDocument()
    })

    it('renders all tabs', () => {
        render(<TaskNav activeView="search" onChange={() => {}} />)

        expect(screen.getByRole('tab', { name: /ingest/i })).toBeInTheDocument()
        expect(screen.getByRole('tab', { name: /search/i })).toBeInTheDocument()
        expect(screen.getByRole('tab', { name: /rag/i })).toBeInTheDocument()
        expect(screen.getByRole('tab', { name: /documents/i })).toBeInTheDocument()
    })

    it('calls onChange when a different tab is clicked', async () => {
        const user = userEvent.setup()
        const handleChange = vi.fn()

        render(<TaskNav activeView="search" onChange={handleChange} />)
        await user.click(screen.getByRole('tab', { name: /ingest/i }))

        expect(handleChange).toHaveBeenCalledWith('ingest')
    })

    it('does not call onChange when the active tab is clicked', async () => {
        const user = userEvent.setup()
        const handleChange = vi.fn()

        render(<TaskNav activeView="search" onChange={handleChange} />)
        await user.click(screen.getByRole('tab', { name: /search/i }))

        expect(handleChange).not.toHaveBeenCalled()
    })
})