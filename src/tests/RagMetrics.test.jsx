import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RagMetrics from '../components/RagMetrics'

describe('RagMetrics', () => {
    it('renders the metrics', () => {
        render(
            <RagMetrics
                metrics={{
                    phases: {
                        retrieval: { latency_ms: 42.5, total_tokens: 11 },
                        llm_generation: { latency_ms: 57.5, total_tokens: 89 },
                    },
                    total_tokens: 100,
                    total_latency_ms: 100,
                }}
            />
        )

        expect(screen.getByText(/total latency/i)).toBeInTheDocument()
        expect(screen.getByText(/total tokens/i)).toBeInTheDocument()
        expect(screen.getByText(/tracked phases/i)).toBeInTheDocument()
    })

    it('calls onClearHistory when clear history is clicked', async () => {
        const user = userEvent.setup()
        const onClearHistory = vi.fn()

        render(
            <RagMetrics
                metrics={{ phases: {}, total_tokens: 100, total_latency_ms: 100 }}
                history={[{ id: 1, createdAt: new Date().toISOString(), query: 'test', metrics: { total_latency_ms: 100, total_tokens: 50 } }]}
                onClearHistory={onClearHistory}
            />
        )

        await user.click(screen.getByRole('button', { name: /clear history/i }))
        expect(onClearHistory).toHaveBeenCalled()
    })

    it('displays history items', () => {
        render(
            <RagMetrics
                metrics={{ phases: {}, total_tokens: 100, total_latency_ms: 100 }}
                history={[
                    { id: 1, createdAt: new Date().toISOString(), query: 'test query', metrics: { total_latency_ms: 100, total_tokens: 50 } },
                ]}
                onClearHistory={() => {}}
            />
        )

        expect(screen.getByText(/test query/i)).toBeInTheDocument()
    })
})