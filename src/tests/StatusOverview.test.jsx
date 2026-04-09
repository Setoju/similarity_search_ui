import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StatusOverview from '../components/StatusOverview'

describe('StatusOverview', () => {
    it('renders the status overview', () => {
        render(<StatusOverview />)
        expect(screen.getByRole('heading', { name: /index status/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /Reload/i })).toBeInTheDocument()
    })

    it('calls onReload when the reload button is clicked', async () => {
        const user = userEvent.setup()
        const handleReload = vi.fn()

        render(<StatusOverview onRefresh={handleReload} />)
        await user.click(screen.getByRole('button', { name: /Reload/i }))
        expect(handleReload).toHaveBeenCalled()
    })

    it('disables the reload button when isBusy is true', () => {
        render(<StatusOverview isBusy={true} />)
        expect(screen.getByRole('button', { name: /Reload/i })).toBeDisabled()
    })
})