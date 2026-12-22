import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ProblemSolution } from './ProblemSolution'

describe('ProblemSolution', () => {
  it('explains common speaker positioning challenges and consultation focus', () => {
    render(<ProblemSolution />)

    expect(
      screen.getByRole('heading', { name: /keahlian anda sudah ada/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/topik anda masih terlalu luas/i)).toBeInTheDocument()
    expect(screen.getByText(/menyusun alur materi/i)).toBeInTheDocument()
    expect(screen.getByText(/sesuaikan dengan layanan/i)).toBeInTheDocument()
  })
})
