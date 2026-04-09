import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RagPanel from '../components/RagPanel'

function createProps(overrides = {}) {
	return {
		query: '',
		onQueryChange: vi.fn(),
		searchType: 'cosine',
		onSearchTypeChange: vi.fn(),
		rerank: false,
		onRerankChange: vi.fn(),
		rerankThreshold: 5,
		onRerankThresholdChange: vi.fn(),
		hyde: false,
		onHydeChange: vi.fn(),
		decompose: false,
		onDecomposeChange: vi.fn(),
		result: null,
		onSubmit: vi.fn((event) => event.preventDefault()),
		isBusy: false,
		...overrides,
	}
}

describe('RagPanel', () => {
	it('renders the rag panel', () => {
		render(<RagPanel {...createProps()} />)

		expect(screen.getByRole('heading', { name: /rag answer/i })).toBeInTheDocument()
		expect(screen.getByRole('button', { name: /run rag/i })).toBeInTheDocument()
		expect(screen.getByRole('textbox', { name: 'Query' })).toBeInTheDocument()
		expect(screen.getByRole('combobox', { name: /search type/i })).toBeInTheDocument()
		expect(screen.getByRole('spinbutton', { name: /rerank threshold/i })).toBeInTheDocument()
	})

	it('calls onSubmit when run rag is clicked', async () => {
		const user = userEvent.setup()
		const onSubmit = vi.fn((event) => event.preventDefault())

		render(<RagPanel {...createProps({ onSubmit })} />)
		await user.click(screen.getByRole('button', { name: /run rag/i }))

		expect(onSubmit).toHaveBeenCalled()
	})

	it('calls toggle handlers when switches are clicked', async () => {
		const user = userEvent.setup()
		const onRerankChange = vi.fn()
		const onHydeChange = vi.fn()
		const onDecomposeChange = vi.fn()

		render(
			<RagPanel
				{...createProps({
					onRerankChange,
					onHydeChange,
					onDecomposeChange,
				})}
			/>
		)

		await user.click(screen.getByRole('switch', { name: /rerank/i }))
		await user.click(screen.getByRole('switch', { name: /hypothetical documents/i }))
		await user.click(screen.getByRole('switch', { name: /decompose/i }))

		expect(onRerankChange).toHaveBeenCalledWith(true)
		expect(onHydeChange).toHaveBeenCalledWith(true)
		expect(onDecomposeChange).toHaveBeenCalledWith(true)
	})

    it('disables the button when isBusy is true', () => {
        const onSubmit = vi.fn((event) => event.preventDefault())

        render(<RagPanel {...createProps({ onSubmit, isBusy: true })} />)
        const runButton = screen.getByRole('button', { name: /run rag/i })

        expect(runButton).toBeDisabled()
    })
})
