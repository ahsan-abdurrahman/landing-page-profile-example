import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LandingPage } from './LandingPage'

describe('LandingPage integration', () => {
  it('routes every primary CTA to #kontak', () => {
    render(<LandingPage />)

    const ctaLabels = [
      'Konsultasi',
      'Pesan Sesi Diagnosa Gratis',
      'Ceritakan tantangan komunikasi Anda',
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

    for (const id of ['awal', 'konten', 'tentang', 'layanan', 'pendekatan', 'klien', 'kontak', 'bukti', 'faq']) {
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

    await user.click(
      screen.getByRole('button', { name: /pesan sesi diagnosa gratis/i }),
    )

    expect(screen.getByRole('status')).toHaveTextContent(
      'Lengkapi bagian yang wajib diisi terlebih dahulu. Kolom bertanda * harus diisi.',
    )
  })

  it('shows a preview success view without claiming the data was sent', async () => {
    const user = userEvent.setup()
    render(<LandingPage />)

    await user.type(screen.getByLabelText(/nama/i), 'Budi Santoso')
    await user.type(screen.getByLabelText(/email/i), 'budi@contoh.id')
    await user.click(
      screen.getByRole('combobox', { name: /kebutuhan konsultasi/i }),
    )
    await user.click(screen.getByRole('option', { name: 'Public Speaking' }))
    await user.click(
      screen.getByRole('button', { name: /pesan sesi diagnosa gratis/i }),
    )

    expect(
      screen.getByRole('heading', { level: 3, name: 'Terima kasih, Budi!' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Mode pratinjau: data belum terkirim'),
    ).toBeInTheDocument()
    expect(document.body.textContent).not.toContain('berhasil terkirim')
    expect(
      screen.getAllByText(/halo@rakapratama\.id/i).length,
    ).toBeGreaterThan(0)
  })

  it('renders sample profile and social proof copy', () => {
    render(<LandingPage />)

    expect(screen.getByText('Andini Maharani')).toBeInTheDocument()
    expect(
      screen.getByText('Direktur Operasional, Arunika Logistik'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Logo klien Arunika' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Logo klien Bumantara' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Logo klien Cakrawala' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText(/Raka Pratama/).length).toBeGreaterThan(0)
  })

  it('renders no fabricated profile or client claims on the page', () => {
    const { container } = render(<LandingPage />)

    expect(container.textContent).not.toContain('Dimas Santoso')
    expect(container.textContent).not.toContain('Nusantara Pay')
    expect(container.textContent).not.toContain('Artha Kapital')
    expect(container.textContent).not.toContain('Surya Medika')
    expect(container.textContent).not.toContain('420+')
    expect(container.textContent).not.toContain('4.9/5')
    expect(container.textContent).not.toContain('ICF Certified Coach')
    expect(container.textContent).not.toContain('[NAMA PROFESIONAL]')
  })
})
