import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { About } from './About'

describe('About', () => {
  it('renders the section heading, placeholder panel, and biography placeholder', () => {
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
      screen.getByText(
        '[BIOGRAFI: Tulis 2-3 kalimat tentang latar belakang, keahlian, dan alasan Anda mendampingi pemimpin serta profesional.]',
      ),
    ).toBeInTheDocument()
  })

  it('renders the coaching philosophy and honest profile facts', () => {
    render(<About />)

    expect(
      screen.getByText(
        /komunikasi yang dipercaya lahir dari gagasan yang jernih, latihan yang terarah, dan keberanian untuk tampil apa adanya\./i,
      ),
    ).toBeInTheDocument()

    expect(screen.getByText('Pengalaman')).toBeInTheDocument()
    expect(screen.getByText('[PENGALAMAN]')).toBeInTheDocument()

    expect(screen.getByText('Kredensial')).toBeInTheDocument()
    expect(screen.getByText('[SERTIFIKASI / PENDIDIKAN]')).toBeInTheDocument()

    expect(screen.getByText('Fokus')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Public speaking, leadership influence, business communication',
      ),
    ).toBeInTheDocument()
  })

  it('points the text CTA to the consultation section', () => {
    render(<About />)

    const cta = screen.getByRole('link', {
      name: /diskusikan kebutuhan anda/i,
    })
    expect(cta).toHaveAttribute('href', '#kontak')
  })
})
