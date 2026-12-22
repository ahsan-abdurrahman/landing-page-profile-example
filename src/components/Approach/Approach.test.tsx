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
        name: 'Dirancang untuk Jadwal Padat dan Situasi Berisiko Tinggi.',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Setiap sesi dibangun dari materi nyata yang sedang Anda kerjakan, bukan ceramah satu arah, agar hasilnya langsung terasa di rapat berikutnya\./i,
      ),
    ).toBeInTheDocument()
  })

  it('lists the three coaching stages in order with Indonesian subtitles and details', () => {
    render(<Approach />)

    const stages = screen.getAllByRole('listitem')
    expect(stages).toHaveLength(3)

    const expectedStages = [
      {
        title: 'Audit & Diagnostik',
        subtitle: 'Minggu 1',
        description:
          'Membedah rekaman presentasi asli Anda untuk menemukan titik blind-spot suara, tempo, dan struktur pesan.',
        detail:
          'Berbeda dari kursus umum yang hanya memberi teori, Anda langsung menerima peta kekuatan dan 3 perbaikan prioritas.',
      },
      {
        title: 'Simulasi Kasus Nyata',
        subtitle: 'Minggu 2–6',
        description:
          'Latihan 1:1 langsung menggunakan materi rapat direksi, keynote, atau pitching yang benar-benar akan Anda hadapi.',
        detail:
          'Setiap sesi mencakup simulasi tanya-jawab sulit, penajaman alur argumen, dan kontrol bahasa tubuh yang terasa alami.',
      },
      {
        title: 'Eksekusi & Evaluasi',
        subtitle: 'Minggu 7–8',
        description:
          'Review langsung pasca-presentasi nyata untuk mengunci kebiasaan baru di bawah tekanan.',
        detail:
          'Anda mendapatkan panduan ringkas yang bisa dipakai ulang setiap kali menghadapi panggung atau keputusan besar berikutnya.',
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
        'Tersedia dalam format 1:1 Privat (Online/Jakarta) dan In-House Executive Workshop. Kami menjaga kerahasiaan seluruh materi klien.',
      ),
    ).toBeInTheDocument()

    const cta = screen.getByRole('link', {
      name: /pesan sesi diagnosa gratis/i,
    })
    expect(cta).toHaveAttribute('href', '#kontak')
  })
})
