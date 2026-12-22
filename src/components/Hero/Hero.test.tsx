import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it('states the speaker-consulting offer and links to the contact form', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { level: 1, name: /bawa keahlian anda ke/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /jadwalkan sesi konsultasi/i }),
    ).toHaveAttribute('href', '#kontak')
    expect(screen.getByText(/\[nama pembicara\]/i)).toBeInTheDocument()
  })
})
