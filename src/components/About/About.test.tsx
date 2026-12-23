import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { About } from './About'

describe('About', () => {
  it('renders the section heading, profile panel, and biography', () => {
    render(<About />)

    const region = screen.getByRole('region', {
      name: /bukan sekadar belajar bicara\. belajar memimpin percakapan\./i,
    })
    expect(region).toHaveAttribute('id', 'tentang')

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /bukan sekadar belajar bicara\. belajar memimpin percakapan\./i,
      }),
    ).toBeInTheDocument()

    expect(screen.getByText('Raka Pratama')).toBeInTheDocument()
    expect(
      screen.getByText(/executive speaking & leadership coach, jakarta/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/raka pratama adalah executive speaking coach/i),
    ).toBeInTheDocument()
  })

  it('renders concrete profile facts', () => {
    render(<About />)

    expect(screen.getByText('Pengalaman')).toBeInTheDocument()
    expect(screen.getByText('12 tahun')).toBeInTheDocument()
    expect(screen.getByText('180+ klien eksekutif')).toBeInTheDocument()

    expect(screen.getByText('Kredensial')).toBeInTheDocument()
    expect(screen.getByText('ICF PCC')).toBeInTheDocument()
    expect(screen.getByText('MBA, Universitas Indonesia')).toBeInTheDocument()

    expect(screen.getByText('Fokus')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Public Speaking, Leadership, Business Communication',
      ),
    ).toBeInTheDocument()
  })

  it('points the text CTA to the consultation section', () => {
    render(<About />)

    const cta = screen.getByRole('link', {
      name: /ceritakan tantangan komunikasi anda/i,
    })
    expect(cta).toHaveAttribute('href', '#kontak')
  })
})
