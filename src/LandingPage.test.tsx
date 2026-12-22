import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LandingPage } from './LandingPage'

describe('LandingPage integration', () => {
  it('routes every primary CTA to #kontak', () => {
    render(<LandingPage />)

    const ctaLabels = [
      'Konsultasi',
      'Jadwalkan Konsultasi',
      'Diskusikan kebutuhan Anda',
    ]

    for (const label of ctaLabels) {
      const matches = screen.getAllByRole('link', { name: label })
      expect(matches.length).toBeGreaterThan(0)
      for (const link of matches) {
        expect(link).toHaveAttribute('href', '#kontak')
      }
    }
  })

  it('exposes every navigation anchor target', () => {
    render(<LandingPage />)

    for (const id of ['awal', 'konten', 'tentang', 'layanan', 'pendekatan', 'kontak', 'bukti']) {
      expect(document.getElementById(id)).not.toBeNull()
    }

    for (const href of ['#awal', '#tentang', '#layanan', '#pendekatan', '#kontak']) {
      const links = screen
        .getAllByRole('link')
        .filter((link) => link.getAttribute('href') === href)
      expect(links.length).toBeGreaterThan(0)
    }
  })

  it('shows the required message when the form is submitted empty', async () => {
    const user = userEvent.setup()
    render(<LandingPage />)

    await user.click(screen.getByRole('button', { name: /ajukan konsultasi/i }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Isi nama dan email dengan format yang benar.',
    )
  })

  it('shows an honest demo status without claiming the data was sent', async () => {
    const user = userEvent.setup()
    render(<LandingPage />)

    await user.type(screen.getByLabelText(/nama/i), 'Budi Santoso')
    await user.type(screen.getByLabelText(/email/i), 'budi@contoh.id')
    await user.click(screen.getByRole('button', { name: /ajukan konsultasi/i }))

    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Data belum dikirim')
    expect(status.textContent).not.toContain('berhasil terkirim')
    expect(screen.getByText(/belum mengirim atau menyimpan data/i)).toBeInTheDocument()
  })

  it('keeps honest placeholders visible in About and SocialProof', () => {
    render(<LandingPage />)

    expect(screen.getByText('[FOTO PROFESIONAL]')).toBeInTheDocument()
    expect(screen.getByText('[PLACEHOLDER: TESTIMONIAL KLIEN]')).toBeInTheDocument()
    expect(screen.getAllByText(/\[LOGO KLIEN/).length).toBe(3)
    expect(screen.getAllByText(/\[NAMA PROFESIONAL\]/).length).toBeGreaterThan(0)
  })

  it('renders no em dashes anywhere on the page', () => {
    const { container } = render(<LandingPage />)

    expect(container.textContent).not.toContain('—')
  })
})
