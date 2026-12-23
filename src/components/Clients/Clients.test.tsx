import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Clients } from './Clients'

describe('Clients', () => {
  it('renders the section shell with its heading', () => {
    render(<Clients />)

    const section = document.getElementById('klien')
    expect(section).toBeInTheDocument()
    expect(section).toHaveAttribute('aria-labelledby', 'klien-title')

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Klien yang Telah Bekerja Sama',
      }),
    ).toBeInTheDocument()
  })

  it('lists nine client logos with names', () => {
    render(<Clients />)

    const logoList = screen.getByRole('list', { name: /logo klien/i })
    const items = within(logoList).getAllByRole('listitem')
    expect(items).toHaveLength(9)

    const logos = within(logoList).getAllByRole('img')
    expect(logos.map((logo) => logo.getAttribute('alt'))).toEqual([
      'Logo klien Arunika',
      'Logo klien Bumantara',
      'Logo klien Cakrawala',
      'Logo klien Kirana',
      'Logo klien Lokavera',
      'Logo klien Nawasena',
      'Logo klien Prasetya',
      'Logo klien Samudra',
      'Logo klien Wirakarya',
    ])

    for (const logo of logos) {
      expect(logo).toHaveAttribute('loading', 'lazy')
      expect(logo).toHaveAttribute('decoding', 'async')
      expect(logo.getAttribute('src')).toBeTruthy()
    }
  })
})
