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

  it('renders three need cards with titles, descriptions, and focus lines', () => {
    render(<Audience />)

    expect(screen.getAllByRole('listitem')).toHaveLength(3)

    const cards = [
      {
        title: 'Presentasi Direksi & Keynote',
        description:
          'Ide strategis Anda kuat, tetapi sering terpotong atau tidak langsung disetujui saat dipaparkan di hadapan board dan investor.',
        focus: 'Struktur pesan tajam dan pembukaan yang mengunci perhatian.',
      },
      {
        title: 'Kepemimpinan & Town Hall',
        description:
          'Memimpin perubahan besar atau menyampaikan keputusan sulit kepada tim tanpa memicu kebingungan maupun resistensi.',
        focus: 'Arahan yang selaras agar tim bergerak searah.',
      },
      {
        title: 'Negosiasi & Pitching Bisnis',
        description:
          'Menghadapi klien besar, mitra strategis, atau diskusi anggaran ketika setiap kalimat menentukan nilai kesepakatan.',
        focus:
          'Argumen terukur dan kendali emosi saat ditekan.',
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
