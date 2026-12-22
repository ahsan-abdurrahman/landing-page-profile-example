import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SiteFooter } from './SiteFooter'

describe('SiteFooter', () => {
  it('renders the brand link, role sublabel and short description', () => {
    render(<SiteFooter />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveClass('on-dark')

    const brandLink = within(footer).getByRole('link', {
      name: /\[NAMA PROFESIONAL\]/i,
    })
    expect(brandLink).toHaveAttribute('href', '#awal')
    expect(brandLink).toHaveTextContent('Speaker & Leadership Coach')

    expect(
      within(footer).getByText(
        'Pendampingan komunikasi untuk pemimpin, profesional, dan calon pembicara yang ingin tampil jelas dan dipercaya.',
      ),
    ).toBeInTheDocument()
  })

  it('links every footer navigation item to its section', () => {
    render(<SiteFooter />)

    const nav = screen.getByRole('navigation', { name: /navigasi footer/i })
    const expectedLinks: Array<[string, string]> = [
      ['Tentang', '#tentang'],
      ['Layanan', '#layanan'],
      ['Pendekatan', '#pendekatan'],
      ['Konsultasi', '#kontak'],
    ]

    for (const [name, href] of expectedLinks) {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute(
        'href',
        href,
      )
    }

    expect(within(nav).getAllByRole('link')).toHaveLength(expectedLinks.length)
  })

  it('shows contact details and social handles as honest non-clickable placeholders', () => {
    render(<SiteFooter />)

    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('WhatsApp')).toBeInTheDocument()

    const email = screen.getByText('[EMAIL KONTAK]')
    const whatsapp = screen.getByText('[NOMOR WHATSAPP]')
    expect(email.closest('a')).toBeNull()
    expect(whatsapp.closest('a')).toBeNull()

    const socialList = screen.getByRole('list', {
      name: 'Placeholder tautan sosial',
    })
    for (const label of ['[INSTAGRAM]', '[LINKEDIN]', '[YOUTUBE]']) {
      const item = within(socialList).getByText(label)
      expect(item.closest('a')).toBeNull()
    }
    expect(within(socialList).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByText(/Placeholder tautan sosial\./)).toBeInTheDocument()

    const hrefs = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(hrefs).toEqual([
      '#awal',
      '#tentang',
      '#layanan',
      '#pendekatan',
      '#kontak',
      '#awal',
    ])
  })

  it('renders the copyright, demo note and back-to-top link', () => {
    render(<SiteFooter />)

    expect(
      screen.getByText('© 2026 [NAMA PROFESIONAL]. Hak cipta dilindungi.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Halaman demo. Ganti semua placeholder sebelum tayang.'),
    ).toBeInTheDocument()

    const backToTop = screen.getByRole('link', { name: /kembali ke atas/i })
    expect(backToTop).toHaveAttribute('href', '#awal')
    expect(backToTop.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('keeps the footer copy free of em dashes', () => {
    const { container } = render(<SiteFooter />)
    expect(container.textContent).not.toContain('—')
  })
})
