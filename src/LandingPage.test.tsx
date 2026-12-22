import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LandingPage } from './LandingPage'

describe('LandingPage', () => {
  it('takes visitors from the primary CTA to the contact form', () => {
    render(<LandingPage />)

    expect(
      screen.getByRole('link', { name: /jadwalkan sesi konsultasi/i }),
    ).toHaveAttribute('href', '#kontak')
    expect(document.getElementById('kontak')).toBeInTheDocument()
  })

  it('validates the consultation form and identifies its demo submission', () => {
    render(<LandingPage />)

    const form = screen.getByRole('form', { name: /form konsultasi/i })
    const status = screen.getByRole('status')

    fireEvent.submit(form)
    expect(status).toHaveTextContent(/isi nama dan email dengan format yang benar/i)

    fireEvent.change(screen.getByLabelText(/nama/i), {
      target: { value: 'Rani' },
    })
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'rani@example.com' },
    })
    fireEvent.submit(form)

    expect(status).toHaveTextContent(/data belum dikirim/i)
  })
})
