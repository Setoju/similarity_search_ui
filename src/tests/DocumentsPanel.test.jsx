import { screen, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DocumentsPanel from '../components/DocumentsPanel'

describe('DocumentsPanel', () => {
    it('renders the documents panel', () => {
        const documents = [
            { id: '1', content: 'Document 1' },
            { id: '2', content: 'Document 2' },
        ]
        render(<DocumentsPanel documents={documents} />)
        expect(screen.getByRole('heading', { name: /documents/i })).toBeInTheDocument()
        expect(screen.getByText('Document 1')).toBeInTheDocument()
        expect(screen.getByText('Document 2')).toBeInTheDocument()

        expect(screen.getByRole('button', { name: /reload/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /clear all/i })).toBeInTheDocument()
    })

    it('renders a message when there are no documents', () => {
        render(<DocumentsPanel documents={[]} />)
        expect(screen.getByText(/no documents loaded/i)).toBeInTheDocument()
    })

    it('shows chunks when button show chunks is clicked', async () => {
        const user = userEvent.setup()

        const documents = [
            {
            id: '1',
            content: 'Document 1',
            chunks: [
                { id: '1.1', content: 'Chunk 1.1', start_char: 0, end_char: 10 },
            ],
            },
        ]

        render(<DocumentsPanel documents={documents} />)

        const chunk = screen.getByText('Chunk 1.1')

        expect(chunk).not.toBeVisible()

        await user.click(screen.getByText(/show chunks/i))

        expect(chunk).toBeVisible()
    })

    it('calls onReload when the reload button is clicked', async () => {
        const user = userEvent.setup()
        const handleReload = vi.fn()

        render(<DocumentsPanel documents={[]} onRefresh={handleReload} />)

        await user.click(screen.getByRole('button', { name: /reload/i }))
        expect(handleReload).toHaveBeenCalled()
    })

    it('calls onClear when the clear all button is clicked', async () => {
        const user = userEvent.setup()
        const handleClear = vi.fn()

        render(<DocumentsPanel documents={[]} onClear={handleClear} />)

        await user.click(screen.getByRole('button', { name: /clear all/i }))
        expect(handleClear).toHaveBeenCalled()
    })
})