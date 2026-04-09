import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DocumentComposer from '../components/DocumentComposer'
import React from 'react'

describe('DocumentComposer', () => {
    it('renders the document composer', () => {
        render(<DocumentComposer onSubmit={() => {}} />)
        expect(screen.getByRole('heading', { name: /add document/i })).toBeInTheDocument()
        expect(screen.getByRole('textbox', { name: /content/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /create and index/i })).toBeInTheDocument()
    })

    it('calls onSubmit when form is submitted', async () => {
        const { user, onSubmit } = renderDocumentComposer()

        const textarea = screen.getByLabelText(/content/i)
        const submitButton = screen.getByRole('button', { name: /create and index/i })

        await user.type(textarea, 'This is a test document.')

        expect(textarea).toHaveValue('This is a test document.')

        await user.click(submitButton)

        expect(onSubmit).toHaveBeenCalledWith('This is a test document.')
    })

    it('does not call onSubmit when the submit button is clicked with empty content', async () => {
        const { user, onSubmit } = renderDocumentComposer()
        const submitButton = screen.getByRole('button', { name: /create and index/i })

        await user.click(submitButton)

        expect(onSubmit).not.toHaveBeenCalled()
    })

    it('does not submit when content is only whitespace', async () => {
        const { user, onSubmit } = renderDocumentComposer()

        const textarea = screen.getByRole('textbox', { name: /content/i })
        const button = screen.getByRole('button', { name: /create and index/i })

        await user.type(textarea, '   ')
        await user.click(button)

        expect(onSubmit).not.toHaveBeenCalled()
    })
})

function renderDocumentComposer({ initialValue = '', onSubmit = vi.fn() } = {}) {
  const user = userEvent.setup()

  function Wrapper() {
    const [value, setValue] = React.useState(initialValue)

    return (
      <DocumentComposer
        value={value}
        onChange={setValue}
        onSubmit={onSubmit}
      />
    )
  }

  render(<Wrapper />)

  return { user, onSubmit }
}