import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { FinalCTA } from './FinalCTA'

const EMPTY_SUBMIT_MESSAGE = 'Isi nama dan email dengan format yang benar.'
const EMAIL_ERROR_MESSAGE = 'Masukkan alamat email yang valid.'
const WHATSAPP_ERROR_MESSAGE =
  'Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.'
const NOT_SENT_MESSAGE =
  'Permintaan Anda siap diproses. (Mode pratinjau: hubungi halo@rakapratama.id atau WhatsApp untuk konfirmasi jadwal instan.)'
const DEMO_NOTE =
  'Sesi 20 menit gratis, rahasia, tanpa komitmen. Balasan maksimal 1×24 jam.'
const CONTACT_NOTE =
  'Slot sesi diagnosa terbatas tiap bulan agar kualitas pendampingan tetap fokus.'

function getSubmitButton() {
  return screen.getByRole('button', { name: /pesan sesi diagnosa gratis/i })
}

function getField(label: RegExp) {
  return screen.getByLabelText(label)
}

function fillField(label: RegExp, value: string) {
  fireEvent.change(getField(label), { target: { value } })
}

function fillValidForm() {
  fillField(/^Nama/, 'Rina Pratama')
  fillField(/^Email/, 'rina@example.com')
  fillField(/^Nomor WhatsApp/, '0812-3456-7890')
  fireEvent.change(getField(/^Kebutuhan konsultasi/), {
    target: { value: 'Public Speaking' },
  })
  fillField(
    /^Pesan \/ Tantangan/,
    'Saya ingin lebih tenang saat memimpin rapat.',
  )
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('FinalCTA', () => {
  it('renders the consultation section with labelled fields and help text', () => {
    render(<FinalCTA />)

    expect(document.getElementById('kontak')).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: /mulai bangun pengaruh/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('form', { name: 'Form konsultasi' }),
    ).toBeInTheDocument()

    const name = getField(/^Nama/)
    expect(name).toBeRequired()
    expect(name).toHaveAttribute('name', 'name')
    expect(name).toHaveAttribute('autocomplete', 'name')

    const email = getField(/^Email/)
    expect(email).toBeRequired()
    expect(email).toHaveAttribute('type', 'email')
    expect(email).toHaveAttribute('name', 'email')
    expect(email).toHaveAttribute('autocomplete', 'email')

    const whatsapp = getField(/^Nomor WhatsApp/)
    expect(whatsapp).not.toBeRequired()
    expect(whatsapp).toHaveAttribute('type', 'tel')
    expect(whatsapp).toHaveAttribute('name', 'whatsapp')
    expect(whatsapp).toHaveAttribute('placeholder', '08xx xxxx xxxx')

    const need = getField(/^Kebutuhan konsultasi/)
    expect(need).toHaveAttribute('name', 'need')
    expect(
      screen.getByRole('option', { name: 'Pilih topik (opsional)' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('option', { name: 'Leadership Influence' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('option', { name: 'Business Communication' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('option', { name: 'Lainnya' }),
    ).toBeInTheDocument()

    const message = getField(/^Pesan \/ Tantangan yang dihadapi/)
    expect(message).toHaveAttribute('name', 'message')
    expect(message).toHaveAttribute('rows', '4')

    const status = screen.getByRole('status')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(status.textContent).toBe('')
    expect(screen.getByText(DEMO_NOTE)).toBeInTheDocument()
    expect(screen.getByText(CONTACT_NOTE)).toBeInTheDocument()
    expect(getSubmitButton()).not.toBeDisabled()
  })

  it('shows the empty submit message and marks required fields invalid', () => {
    render(<FinalCTA />)

    fireEvent.click(getSubmitButton())

    const status = screen.getByRole('status')
    expect(status).toHaveTextContent(EMPTY_SUBMIT_MESSAGE)

    const name = getField(/^Nama/)
    const email = getField(/^Email/)
    const whatsapp = getField(/^Nomor WhatsApp/)

    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(email).toHaveAttribute('aria-invalid', 'true')
    expect(whatsapp).not.toHaveAttribute('aria-invalid')

    expect(name).toHaveAttribute('aria-describedby', 'kontak-name-error')
    expect(email).toHaveAttribute('aria-describedby', 'kontak-email-error')
    expect(document.getElementById('kontak-name-error')).toHaveTextContent(
      'Nama wajib diisi.',
    )
    expect(document.getElementById('kontak-email-error')).toHaveTextContent(
      EMAIL_ERROR_MESSAGE,
    )
    expect(getSubmitButton()).not.toBeDisabled()
    expect(screen.getByText(DEMO_NOTE)).toBeInTheDocument()
  })

  it('rejects an invalid email when the name is filled in', () => {
    render(<FinalCTA />)

    fillField(/^Nama/, 'Rina Pratama')
    fillField(/^Email/, 'rina@example')
    fireEvent.click(getSubmitButton())

    expect(screen.getByRole('status')).toHaveTextContent(EMAIL_ERROR_MESSAGE)
    expect(getField(/^Email/)).toHaveAttribute('aria-invalid', 'true')
    expect(getField(/^Nama/)).not.toHaveAttribute('aria-invalid')
    expect(document.getElementById('kontak-email-error')).toHaveTextContent(
      EMAIL_ERROR_MESSAGE,
    )
  })

  it('rejects an invalid WhatsApp number and links its error text', () => {
    render(<FinalCTA />)

    fillField(/^Nama/, 'Rina Pratama')
    fillField(/^Email/, 'rina@example.com')
    fillField(/^Nomor WhatsApp/, '12-34')
    fireEvent.click(getSubmitButton())

    const whatsapp = getField(/^Nomor WhatsApp/)
    expect(screen.getByRole('status')).toHaveTextContent(WHATSAPP_ERROR_MESSAGE)
    expect(whatsapp).toHaveAttribute('aria-invalid', 'true')
    expect(whatsapp).toHaveAttribute(
      'aria-describedby',
      'kontak-whatsapp-error',
    )
    expect(document.getElementById('kontak-whatsapp-error')).toHaveTextContent(
      WHATSAPP_ERROR_MESSAGE,
    )
  })

  it('accepts a valid submission and states clearly that nothing was sent', () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')

    render(<FinalCTA />)

    fillValidForm()
    fireEvent.click(getSubmitButton())

    const status = screen.getByRole('status')
    expect(status).toHaveTextContent(NOT_SENT_MESSAGE)
    expect(
      screen.getByText('Formulir sudah terisi.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/untuk penjadwalan langsung saat mode pratinjau ini/i),
    ).toBeInTheDocument()
    expect(screen.getByText(DEMO_NOTE)).toBeInTheDocument()

    expect(getField(/^Nama/)).not.toHaveAttribute('aria-invalid')
    expect(getField(/^Email/)).not.toHaveAttribute('aria-invalid')
    expect(getField(/^Nomor WhatsApp/)).not.toHaveAttribute('aria-invalid')

    expect(fetchSpy).not.toHaveBeenCalled()
    expect(setItemSpy).not.toHaveBeenCalled()
    expect(document.body.textContent).not.toMatch(/berhasil terkirim/i)
    expect(getSubmitButton()).not.toBeDisabled()
  })

  it('accepts a submission without the optional fields', () => {
    render(<FinalCTA />)

    fillField(/^Nama/, 'Rina Pratama')
    fillField(/^Email/, 'rina@example.com')
    fireEvent.click(getSubmitButton())

    expect(screen.getByRole('status')).toHaveTextContent(NOT_SENT_MESSAGE)
  })

  it('clears a field error once the value is corrected', () => {
    render(<FinalCTA />)

    fireEvent.click(getSubmitButton())
    expect(getField(/^Nama/)).toHaveAttribute('aria-invalid', 'true')

    fillField(/^Nama/, 'Rina Pratama')

    expect(getField(/^Nama/)).not.toHaveAttribute('aria-invalid')
    expect(
      screen.queryByText('Nama wajib diisi.'),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('status').textContent).toBe('')
  })
})
