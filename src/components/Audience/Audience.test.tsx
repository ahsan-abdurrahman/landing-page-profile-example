import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Audience } from './Audience'

describe('Audience', () => {
  it('exposes the layanan anchor and names the section with its heading', () => {
    render(<Audience />)

    const section = document.getElementById('layanan')
    expect(section).toBeInTheDocument()
    expect(section?.tagName).toBe('SECTION')
    expect(section).toHaveAccessibleName(
      /komunikasi yang baik bukan sekadar berbicara\./i,
    )
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /komunikasi yang baik bukan sekadar berbicara\./i,
      }),
    ).toBeInTheDocument()
  })

  it('renders the eyebrow and lead copy', () => {
    render(<Audience />)

    expect(screen.getByText('Kebutuhan Anda')).toBeInTheDocument()
    expect(
      screen.getByText(
        /tiga kebutuhan ini sering muncul saat keahlian sudah kuat, tetapi pesan belum tersampaikan dengan utuh\./i,
      ),
    ).toBeInTheDocument()
  })

  it('renders three need cards with titles, descriptions, and focus lines', () => {
    render(<Audience />)

    expect(screen.getAllByRole('listitem')).toHaveLength(3)

    const cards = [
      {
        title: 'Public Speaking',
        description:
          'Membangun kepercayaan diri dan kemampuan menyampaikan gagasan di depan audiens.',
        focus: 'Tampil tenang, terstruktur, dan mudah diingat.',
      },
      {
        title: 'Leadership Influence',
        description:
          'Meningkatkan kemampuan memimpin, memengaruhi, dan membangun kepercayaan tim.',
        focus: 'Menyampaikan arah dan keputusan dengan jelas.',
      },
      {
        title: 'Business Communication',
        description:
          'Menyampaikan ide, melakukan negosiasi, dan membangun hubungan profesional.',
        focus: 'Membuka percakapan sulit dan menjaga hubungan baik.',
      },
    ]

    for (const card of cards) {
      expect(
        screen.getByRole('heading', { level: 3, name: card.title }),
      ).toBeInTheDocument()
      expect(screen.getByText(card.description)).toBeInTheDocument()
      expect(screen.getByText(new RegExp(card.focus.replace('.', '\\.')))).toBeInTheDocument()
    }

    expect(screen.getAllByText('Yang ingin Anda capai:')).toHaveLength(3)
  })
})
