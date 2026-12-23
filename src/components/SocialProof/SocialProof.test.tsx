import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SocialProof } from './SocialProof'

describe('SocialProof', () => {
  it('renders the section shell with its heading', () => {
    render(<SocialProof />)

    const section = document.getElementById('bukti')
    expect(section).toBeInTheDocument()
    expect(section).toHaveAttribute('aria-labelledby', 'bukti-title')

    const heading = screen.getByRole('heading', {
      level: 2,
      name: /Kepercayaan Tumbuh dari Bukti, Bukan Sekadar Klaim$/ ,
    })
    expect(heading).toBeInTheDocument()
  })

  it('shows the testimonial card with client details', () => {
    render(<SocialProof />)

    const card = screen.getByRole('figure', {
      name: 'Testimoni klien',
    })

    expect(
      within(card).getByText(/sebelum coaching, presentasi saya ke direksi/i),
    ).toBeInTheDocument()
    expect(within(card).getByText('Andini Maharani')).toBeInTheDocument()
    expect(
      within(card).getByText('Direktur Operasional, Arunika Logistik'),
    ).toBeInTheDocument()
  })

  it('shows a short info sheet over the workshop photo and closes it', async () => {
    const user = userEvent.setup()
    render(<SocialProof />)

    const trigger = screen.getByRole('button', {
      name: 'Lihat info tentang foto',
    })
    await user.click(trigger)

    const dialog = screen.getByRole('dialog', { name: 'Tentang foto ini' })
    expect(
      within(dialog).getByText(/ilustrasi stok dari Pexels/i),
    ).toBeInTheDocument()
    expect(within(dialog).queryByRole('searchbox')).not.toBeInTheDocument()

    await user.click(
      within(dialog).getByRole('button', { name: 'Tutup info foto' }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(trigger)
    expect(
      screen.getByRole('dialog', { name: 'Tentang foto ini' }),
    ).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders the workshop photo with caption and lazy loading', () => {
    const { container } = render(<SocialProof />)

    const image = screen.getByRole('img', {
      name: 'Ilustrasi suasana workshop dan diskusi profesional',
    })
    expect(image).toHaveAttribute('loading', 'lazy')
    expect(image).toHaveAttribute('decoding', 'async')
    expect(image).toHaveAttribute('width', '1000')
    expect(image).toHaveAttribute('height', '667')
    expect(image.getAttribute('src')).toBeTruthy()

    const figure = container.querySelector('figure')
    expect(figure).not.toBeNull()
    expect(
      figure?.querySelector('figcaption'),
    ).toHaveTextContent(
      'Foto ilustrasi stok (Pexels/Pavel Danilyuk). Bukan dokumentasi klien atau kegiatan Raka Pratama.',
    )
  })
})
