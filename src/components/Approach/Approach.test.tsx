import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Approach } from './Approach'

describe('Approach', () => {
  it('renders the approach section heading and intro copy', () => {
    render(<Approach />)

    expect(document.getElementById('pendekatan')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Setiap Pemimpin Memiliki Tantangan Komunikasi yang Berbeda.',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Pendekatan')).toBeInTheDocument()
    expect(
      screen.getByText(/coaching tidak dimulai dari modul yang sama untuk semua orang/i),
    ).toBeInTheDocument()
  })

  it('lists the three coaching stages in order with Indonesian subtitles and details', () => {
    render(<Approach />)

    const stages = screen.getAllByRole('listitem')
    expect(stages).toHaveLength(3)

    const expectedStages = [
      {
        title: 'Understand',
        subtitle: 'Memahami',
        description:
          'Memahami kebutuhan, tantangan, dan tujuan komunikasi individu.',
        detail:
          'Percakapan awal memetakan situasi nyata, audiens, dan hasil yang Anda inginkan.',
      },
      {
        title: 'Develop',
        subtitle: 'Mengembangkan',
        description:
          'Mengembangkan kemampuan komunikasi berdasarkan kebutuhan nyata.',
        detail:
          'Latihan dirancang sesuai peran, gaya bicara, dan tantangan yang sedang dihadapi.',
      },
      {
        title: 'Apply',
        subtitle: 'Menerapkan',
        description: 'Menerapkan kemampuan melalui praktik dan evaluasi.',
        detail:
          'Anda mencoba, menerima umpan balik, lalu memperbaiki cara penyampaian sampai terasa alami.',
      },
    ]

    expectedStages.forEach((expected, index) => {
      const stage = stages[index]

      expect(
        within(stage).getByRole('heading', { level: 3, name: expected.title }),
      ).toBeInTheDocument()
      expect(within(stage).getByText(expected.subtitle)).toBeInTheDocument()
      expect(within(stage).getByText(expected.description)).toBeInTheDocument()
      expect(within(stage).getByText(expected.detail)).toBeInTheDocument()
    })
  })

  it('shows the confirmation note and points the CTA to the contact section', () => {
    render(<Approach />)

    expect(
      screen.getByText(
        'Tahapan ini adalah rancangan konten awal dan perlu dikonfirmasi dengan pemilik layanan.',
      ),
    ).toBeInTheDocument()

    const cta = screen.getByRole('link', {
      name: /diskusikan kebutuhan anda/i,
    })
    expect(cta).toHaveAttribute('href', '#kontak')
  })
})
