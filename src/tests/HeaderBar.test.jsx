import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HeaderBar from '../components/HeaderBar'

describe('HeaderBar', () => {
    it('renders the header bar', () => {
        render(<HeaderBar />)
        expect(screen.getByRole('heading', { name: /rag console/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /refresh data/i })).toBeInTheDocument()
    })

    it('calls onRefresh when the refresh button is clicked', async () => {
        const user = userEvent.setup()
        const handleRefresh = vi.fn()

        render(<HeaderBar onRefresh={handleRefresh} />)
        await user.click(screen.getByRole('button', { name: /refresh data/i }))
        expect(handleRefresh).toHaveBeenCalled()
    })
})