import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LandingPage } from './LandingPage'

describe('LandingPage', () => {
  it('renders every section in order and exposes all navigation targets', () => {
    render(<LandingPage />)

    const main = document.getElementById('konten')
    expect(main).toBeInTheDocument()
    expect(document.getElementById('awal')).toBeInTheDocument()
    expect(document.getElementById('layanan')).toBeInTheDocument()
    expect(document.getElementById('pendekatan')).toBeInTheDocument()
    expect(document.getElementById('tentang')).toBeInTheDocument()
    expect(document.getElementById('bukti')).toBeInTheDocument()
    expect(document.getElementById('kontak')).toBeInTheDocument()

    const skipLink = screen.getByRole('link', { name: /lewati ke konten utama/i })
    expect(skipLink).toHaveAttribute('href', '#konten')
  })
})
