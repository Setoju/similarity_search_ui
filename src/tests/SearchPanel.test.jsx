import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchPanel from '../components/SearchPanel'

describe('SearchPanel', () => {
    it('renders the search panel', () => {
        const results = []
        render(<SearchPanel results={results} />)
        expect(screen.getByRole('heading', { name: /retrieval search/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /chunk search/i})).toBeInTheDocument()
    })

    it('chooses the correct search type based on user selection', async () => {
        const user = userEvent.setup()
        const onSearchTypeChange = vi.fn()

        render(<SearchPanel results={[]} onSearchTypeChange={onSearchTypeChange} />)

        const select = screen.getByLabelText(/search type/i)
        await user.click(select)

        const option = await screen.findByRole('option', { name: /euclidean/i })
        await user.click(option)

        expect(onSearchTypeChange).toHaveBeenCalledWith('euclidean')

        expect(select).toHaveTextContent('euclidean')
    })

    it('calls onModeChange when a different mode is selected', async () => {
        const user = userEvent.setup()
        const onModeChange = vi.fn()

        render(<SearchPanel results={[]} mode="documents" onModeChange={onModeChange} />)

        const chunkButton = screen.getByRole('button', { name: /chunks/i })
        await user.click(chunkButton)
        expect(onModeChange).toHaveBeenCalledWith('chunks')
    })

    it('does not call onModeChange when the same mode is selected', async () => {
        const user = userEvent.setup()
        const onModeChange = vi.fn()

        render(<SearchPanel results={[]} mode="documents" onModeChange={onModeChange} />)
        const documentButton = screen.getByRole('button', { name: /documents/i })
        await user.click(documentButton)
        expect(onModeChange).not.toHaveBeenCalled()
    })
})