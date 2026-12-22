import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Benefits } from './Benefits'

describe('Benefits', () => {
  it('presents the consultation focus as editable demo content', () => {
    render(<Benefits />)

    expect(
      screen.getByRole('heading', { name: /dari keahlian ke materi/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Sudut pandang' })).toBeInTheDocument()
    expect(screen.getByText(/contoh layanan untuk demo portofolio/i)).toBeInTheDocument()
  })
})
