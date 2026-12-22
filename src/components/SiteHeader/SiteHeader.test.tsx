import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SiteHeader } from './SiteHeader'

describe('SiteHeader', () => {
  it('renders the brand and desktop navigation with valid targets', () => {
    render(<SiteHeader />)

    const brand = screen.getByRole('link', { name: /raka pratama/i })
    expect(brand).toHaveAttribute('href', '#awal')
    expect(
      within(brand).getByText('Executive Speaking & Leadership Coach'),
    ).toBeInTheDocument()

    const desktopNav = screen.getByRole('navigation', {
      name: 'Navigasi utama',
    })
    expect(within(desktopNav).getByRole('link', { name: 'Tentang' })).toHaveAttribute(
      'href',
      '#tentang',
    )
    expect(within(desktopNav).getByRole('link', { name: 'Layanan' })).toHaveAttribute(
      'href',
      '#layanan',
    )
    expect(
      within(desktopNav).getByRole('link', { name: 'Pendekatan' }),
    ).toHaveAttribute('href', '#pendekatan')
    expect(within(desktopNav).getByRole('link', { name: 'Konsultasi' })).toHaveAttribute(
      'href',
      '#kontak',
    )
  })

  it('starts with the mobile menu closed and exposes its toggle state', () => {
    render(<SiteHeader />)

    const menuButton = screen.getByRole('button', {
      name: 'Buka menu navigasi',
    })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAttribute('aria-controls', 'navigasi-mobile')
    expect(
      screen.queryByRole('navigation', { name: 'Navigasi mobile' }),
    ).not.toBeInTheDocument()
  })

  it('opens the mobile menu with all links and the consultation CTA', () => {
    render(<SiteHeader />)

    const menuButton = screen.getByRole('button', {
      name: 'Buka menu navigasi',
    })
    fireEvent.click(menuButton)

    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton).toHaveAccessibleName('Tutup menu navigasi')

    const mobileNav = screen.getByRole('navigation', {
      name: 'Navigasi mobile',
    })
    expect(within(mobileNav).getByRole('link', { name: 'Tentang' })).toHaveAttribute(
      'href',
      '#tentang',
    )
    expect(within(mobileNav).getByRole('link', { name: 'Layanan' })).toHaveAttribute(
      'href',
      '#layanan',
    )
    expect(within(mobileNav).getByRole('link', { name: 'Pendekatan' })).toHaveAttribute(
      'href',
      '#pendekatan',
    )
    expect(within(mobileNav).getByRole('link', { name: 'Konsultasi' })).toHaveAttribute(
      'href',
      '#kontak',
    )
  })

  it('closes the mobile menu when a link is clicked', () => {
    render(<SiteHeader />)

    const menuButton = screen.getByRole('button', {
      name: 'Buka menu navigasi',
    })
    fireEvent.click(menuButton)

    const mobileNav = screen.getByRole('navigation', {
      name: 'Navigasi mobile',
    })
    fireEvent.click(within(mobileNav).getByRole('link', { name: 'Layanan' }))

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAccessibleName('Buka menu navigasi')
    expect(
      screen.queryByRole('navigation', { name: 'Navigasi mobile' }),
    ).not.toBeInTheDocument()
  })

  it('closes the mobile menu on Escape and returns focus to the toggle', () => {
    render(<SiteHeader />)

    const menuButton = screen.getByRole('button', {
      name: 'Buka menu navigasi',
    })
    fireEvent.click(menuButton)

    const mobileNav = screen.getByRole('navigation', {
      name: 'Navigasi mobile',
    })
    const firstLink = within(mobileNav).getByRole('link', { name: 'Tentang' })
    firstLink.focus()
    expect(firstLink).toHaveFocus()

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveFocus()
    expect(
      screen.queryByRole('navigation', { name: 'Navigasi mobile' }),
    ).not.toBeInTheDocument()
  })

  it('switches to the solid state after the page scrolls past the threshold', () => {
    render(<SiteHeader />)

    const header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-scrolled', 'false')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 48 })
    fireEvent.scroll(window)
    expect(header).toHaveAttribute('data-scrolled', 'true')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    fireEvent.scroll(window)
    expect(header).toHaveAttribute('data-scrolled', 'false')
  })
})
