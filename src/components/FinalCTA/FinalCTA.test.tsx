import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FinalCTA } from './FinalCTA'

describe('FinalCTA', () => {
  it('offers a labeled contact form with an honest demo notice', () => {
    render(<FinalCTA />)

    expect(
      screen.getByRole('heading', { name: /mari bahas panggung/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('form', { name: /form konsultasi/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/nama/i)).toBeRequired()
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('type', 'email')
    expect(screen.getByText(/belum mengirim atau menyimpan data/i)).toBeInTheDocument()
  })
})
