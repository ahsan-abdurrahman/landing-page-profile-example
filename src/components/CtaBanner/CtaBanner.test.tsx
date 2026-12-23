import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CtaBanner } from './CtaBanner'

describe('CtaBanner', () => {
  it('renders the centered call-to-action and routes to the contact form', () => {
    render(<CtaBanner />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Siap tampil lebih percaya diri hari ini?',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(/sesi diagnosa gratis 20 menit via zoom/i),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Pesan Sesi Diagnosa Gratis' }),
    ).toHaveAttribute('href', '#kontak')
  })
})
