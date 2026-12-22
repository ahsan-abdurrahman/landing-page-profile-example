import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialProof } from './SocialProof'

describe('SocialProof', () => {
  it('renders the section shell with eyebrow, heading and honest lead', () => {
    render(<SocialProof />)

    const section = document.getElementById('bukti')
    expect(section).toBeInTheDocument()
    expect(section).toHaveAttribute('aria-labelledby', 'bukti-title')

    expect(screen.getByText(/bukti & kepercayaan/i)).toBeInTheDocument()

    const heading = screen.getByRole('heading', {
      level: 2,
      name: /Kepercayaan Tumbuh dari Bukti, Bukan Sekadar Klaim\./,
    })
    expect(heading).toBeInTheDocument()

    expect(
      screen.getByText(
        /Bagian ini disiapkan untuk menampilkan pengalaman nyata bersama klien\. Selama data belum tersedia, semua bukti ditandai sebagai placeholder\./,
      ),
    ).toBeInTheDocument()
  })

  it('shows the testimonial placeholder card without invented names or numbers', () => {
    render(<SocialProof />)

    const card = screen.getByRole('figure', {
      name: /placeholder testimoni klien/i,
    })

    expect(
      within(card).getByText('[PLACEHOLDER: TESTIMONIAL KLIEN]'),
    ).toBeInTheDocument()
    expect(within(card).getByText('[NAMA KLIEN]')).toBeInTheDocument()
    expect(within(card).getByText('[JABATAN, PERUSAHAAN]')).toBeInTheDocument()
    expect(card.textContent).not.toMatch(/\d/)
  })

  it('lists three logo placeholders under the client heading', () => {
    render(<SocialProof />)

    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Klien yang telah bekerja sama',
      }),
    ).toBeInTheDocument()

    const logoList = screen.getByRole('list', {
      name: /placeholder logo klien/i,
    })
    const items = within(logoList).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items.map((item) => item.textContent)).toEqual([
      '[LOGO KLIEN 1]',
      '[LOGO KLIEN 2]',
      '[LOGO KLIEN 3]',
    ])
  })

  it('renders the workshop illustration with honest caption and lazy loading', () => {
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
    expect(figure?.querySelector('figcaption')?.textContent).toBe(
      'Foto ilustrasi stok (Pexels/Pavel Danilyuk). Bukan dokumentasi klien atau kegiatan [NAMA PROFESIONAL].',
    )
  })
})
