import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SiteFooter } from './SiteFooter'

afterEach(() => {
  localStorage.removeItem('rakapratama-theme')
  delete document.documentElement.dataset.theme
})

describe('SiteFooter', () => {
  it('renders the brand link, role sublabel and short description', () => {
    render(<SiteFooter />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveClass('on-dark')

    const brandLink = within(footer).getByRole('link', {
      name: /Raka Pratama/i,
    })
    expect(brandLink).toHaveAttribute('href', '#awal')
    expect(brandLink).toHaveTextContent(
      'Executive Speaking & Leadership Coach',
    )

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
      ['Bukti', '#bukti'],
      ['FAQ', '#faq'],
    ]

    for (const [name, href] of expectedLinks) {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute(
        'href',
        href,
      )
    }

    expect(within(nav).getAllByRole('link')).toHaveLength(expectedLinks.length)
  })

  it('lists service links that point to real sections', () => {
    render(<SiteFooter />)

    const services = screen.getByRole('navigation', {
      name: 'Layanan footer',
    })

    for (const [name, href] of [
      ['Public Speaking', '#layanan'],
      ['Leadership Influence', '#layanan'],
      ['Business Communication', '#layanan'],
      ['In-House Executive Workshop', '#pendekatan'],
    ] as const) {
      expect(within(services).getByRole('link', { name })).toHaveAttribute(
        'href',
        href,
      )
    }
  })

  it('shows contact details as text and social media as icon links', () => {
    render(<SiteFooter />)

    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('WhatsApp')).toBeInTheDocument()

    const email = screen.getByText('halo@rakapratama.id')
    const whatsapp = screen.getByText('+62 812-8490-2177')
    expect(email.closest('a')).toBeNull()
    expect(whatsapp.closest('a')).toBeNull()

    const socialList = screen.getByRole('list', {
      name: 'Tautan media sosial',
    })
    expect(within(socialList).getAllByRole('listitem')).toHaveLength(4)

    for (const [name, href] of [
      ['Instagram', 'https://www.instagram.com/rakapratama/'],
      ['X', 'https://x.com/rakapratama'],
      ['LinkedIn', 'https://www.linkedin.com/in/rakapratama/'],
      ['YouTube', 'https://www.youtube.com/@rakapratama'],
    ] as const) {
      const link = within(socialList).getByRole('link', { name })
      expect(link).toHaveAttribute('href', href)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    }

    expect(
      screen.getByText('Jakarta, Indonesia • Sesi online & tatap muka'),
    ).toBeInTheDocument()

    const hrefs = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(hrefs).toEqual([
      '#awal',
      '#tentang',
      '#layanan',
      '#pendekatan',
      '#bukti',
      '#faq',
      '#layanan',
      '#layanan',
      '#layanan',
      '#pendekatan',
      '#kontak',
      'https://www.instagram.com/rakapratama/',
      'https://x.com/rakapratama',
      'https://www.linkedin.com/in/rakapratama/',
      'https://www.youtube.com/@rakapratama',
      '#awal',
    ])
  })

  it('renders the copyright, demo note and back-to-top link', () => {
    render(<SiteFooter />)

    expect(
      screen.getByText('© 2026 Raka Pratama. Hak cipta dilindungi.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Data profil dan testimoni menggunakan data dummy untuk pratinjau.',
      ),
    ).toBeInTheDocument()

    const backToTop = screen.getByRole('link', { name: /kembali ke atas/i })
    expect(backToTop).toHaveAttribute('href', '#awal')
    expect(backToTop.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('lets the visitor switch between default, light and dark themes', () => {
    render(<SiteFooter />)

    const group = screen.getByRole('group', { name: 'Tema tampilan' })
    const defaultButton = within(group).getByRole('button', { name: 'Default' })
    const lightButton = within(group).getByRole('button', { name: 'Terang' })
    const darkButton = within(group).getByRole('button', { name: 'Gelap' })

    expect(defaultButton).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).not.toBe('dark')

    fireEvent.click(darkButton)
    expect(darkButton).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('rakapratama-theme')).toBe('dark')

    fireEvent.click(lightButton)
    expect(lightButton).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('rakapratama-theme')).toBe('light')

    fireEvent.click(defaultButton)
    expect(defaultButton).toHaveAttribute('aria-pressed', 'true')
    expect(localStorage.getItem('rakapratama-theme')).toBe('system')
  })

  it('keeps the footer copy free of em dashes', () => {
    const { container } = render(<SiteFooter />)
    expect(container.textContent).not.toContain('—')
  })
})
