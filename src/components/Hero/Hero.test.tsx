import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the problem to solution headline with the trust accent', () => {
    render(<Hero />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent(/sudah kompeten/i)
    expect(heading).toHaveTextContent(/saatnya dipercaya saat berbicara/i)
    expect(heading).toHaveTextContent(/dipercaya saat berbicara/i)
  })

  it('points the primary CTA to the consultation section', () => {
    render(<Hero />)

    const cta = screen.getByRole('link', { name: /pesan sesi diagnosa gratis/i })
    expect(cta).toHaveAttribute('href', '#kontak')
  })

  it('points the secondary link to the approach section', () => {
    render(<Hero />)

    const secondary = screen.getByRole('link', { name: /lihat metode c\.l\.a\.r\.i\.t\.y\./i })
    expect(secondary).toHaveAttribute('href', '#pendekatan')
  })

  it('renders the honest stock photo caption', () => {
    render(<Hero />)

    expect(
      screen.getByText(
        /foto ilustrasi stok \(pexels\/jitte davidson\), bukan foto raka pratama\./i,
      ),
    ).toBeInTheDocument()
  })

  it('describes the speaker in the image alt text', () => {
    render(<Hero />)

    const image = screen.getByRole('img', {
      name: /ilustrasi pembicara profesional sedang berbicara di depan mikrofon/i,
    })
    expect(image).toHaveAttribute(
      'alt',
      'Ilustrasi pembicara profesional sedang berbicara di depan mikrofon',
    )
    expect(image).toHaveAttribute('width', '1000')
    expect(image).toHaveAttribute('height', '1250')
  })
})
