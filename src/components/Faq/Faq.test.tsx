import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Faq } from './Faq'

describe('Faq', () => {
  it('renders the section heading and all questions', () => {
    render(<Faq />)

    const section = document.getElementById('faq')
    expect(section).toBeInTheDocument()
    expect(section).toHaveAttribute('aria-labelledby', 'faq-title')

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Masih Ada yang Ingin Anda Pastikan?',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Apa itu Sesi Diagnosa Gratis?'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Bagaimana cara memulai?'),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('button', { expanded: false })).toHaveLength(6)
    expect(screen.getAllByRole('button', { expanded: true })).toHaveLength(1)
  })

  it('opens the first answer by default', () => {
    render(<Faq />)

    const firstTrigger = screen.getByRole('button', {
      name: 'Apa itu Sesi Diagnosa Gratis?',
    })
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true')

    const panel = screen.getByRole('region', {
      name: 'Apa itu Sesi Diagnosa Gratis?',
    })
    expect(panel).toHaveTextContent(/sesi 20 menit via zoom/i)
  })

  it('switches open answers and closes the active one on second click', async () => {
    const user = userEvent.setup()
    render(<Faq />)

    const secondTrigger = screen.getByRole('button', {
      name: 'Siapa yang cocok mengikuti pendampingan?',
    })
    await user.click(secondTrigger)

    expect(secondTrigger).toHaveAttribute('aria-expanded', 'true')
    const secondPanel = screen.getByRole('region', {
      name: 'Siapa yang cocok mengikuti pendampingan?',
    })
    expect(
      within(secondPanel).getByText(/pemimpin, profesional/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Apa itu Sesi Diagnosa Gratis?' }),
    ).toHaveAttribute('aria-expanded', 'false')

    await user.click(secondTrigger)
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByRole('region', {
        name: 'Siapa yang cocok mengikuti pendampingan?',
      }),
    ).not.toBeInTheDocument()
  })
})
