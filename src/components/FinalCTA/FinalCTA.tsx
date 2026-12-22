import { useState } from 'react'
import type { FormEvent } from 'react'
import { ChevronDown, CircleAlert, Info, Mail, Phone } from 'lucide-react'
import { Button } from '../ui'
import styles from './FinalCTA.module.css'

type FieldName = 'name' | 'email' | 'whatsapp'
type FieldErrors = Partial<Record<FieldName, string>>
type StatusState = { tone: 'error' | 'info'; message: string } | null

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_SEPARATORS = /[\s+-]/g
const PHONE_DIGITS = /^\d{9,15}$/

const MESSAGES = {
  empty: 'Isi nama dan email dengan format yang benar.',
  nameRequired: 'Nama wajib diisi.',
  emailInvalid: 'Masukkan alamat email yang valid.',
  whatsappInvalid:
    'Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.',
  notSent:
    'Permintaan Anda siap diproses. (Mode pratinjau: hubungi halo@rakapratama.id atau WhatsApp untuk konfirmasi jadwal instan.)',
  demoNote:
    'Sesi 20 menit gratis, rahasia, tanpa komitmen. Balasan maksimal 1×24 jam.',
} as const

const PROCESS_STEPS = [
  { number: '01', text: 'Isi formulir singkat tentang rapat atau tantangan komunikasi Anda.' },
  { number: '02', text: 'Ikuti Sesi Diagnosa Gratis 20 menit via Zoom (100% rahasia).' },
  {
    number: '03',
    text: 'Bawa pulang 3 rekomendasi konkret yang bisa langsung Anda praktikkan.',
  },
] as const

const CONSULTATION_NEEDS = [
  'Public Speaking',
  'Leadership Influence',
  'Business Communication',
  'Lainnya',
] as const

function readField(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function isValidWhatsApp(value: string) {
  return PHONE_DIGITS.test(value.replace(PHONE_SEPARATORS, ''))
}

function joinClasses(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function FinalCTA() {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<StatusState>(null)

  function handleFieldChange(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) {
        return current
      }
      const next = { ...current }
      delete next[field]
      return next
    })
    setStatus((current) => (current ? null : current))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = readField(formData, 'name').trim()
    const email = readField(formData, 'email').trim()
    const whatsapp = readField(formData, 'whatsapp').trim()

    const nameMissing = name === ''
    const emailInvalid = !EMAIL_PATTERN.test(email)
    const whatsappInvalid = whatsapp !== '' && !isValidWhatsApp(whatsapp)

    const nextErrors: FieldErrors = {}
    if (nameMissing) {
      nextErrors.name = MESSAGES.nameRequired
    }
    if (emailInvalid) {
      nextErrors.email = MESSAGES.emailInvalid
    }
    if (whatsappInvalid) {
      nextErrors.whatsapp = MESSAGES.whatsappInvalid
    }
    setErrors(nextErrors)

    const firstError =
      nextErrors.name && nextErrors.email
        ? MESSAGES.empty
        : nextErrors.name ?? nextErrors.email ?? nextErrors.whatsapp

    if (firstError) {
      setStatus({ tone: 'error', message: firstError })
      return
    }

    setStatus({ tone: 'info', message: MESSAGES.notSent })
  }

  return (
    <section
      id="kontak"
      className={joinClasses(styles.root, 'on-dark')}
      aria-labelledby="kontak-title"
    >
      <div className={joinClasses(styles.inner, 'container')}>
        <div className={styles.copy}>
          <h2
            id="kontak-title"
            className={joinClasses(styles.title, 'section-title')}
          >
            Mulai Bangun Pengaruh Melalui Komunikasi yang Lebih Baik.
          </h2>
          <p className={styles.lead}>
            Ceritakan tantangan komunikasi yang sedang Anda hadapi. Mari
            diskusikan bagaimana coaching dapat membantu.
          </p>

          <ol className={styles.steps}>
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className={styles.step}>
                <span className={styles.stepNumber}>{step.number}</span>
                <span className={styles.stepText}>{step.text}</span>
              </li>
            ))}
          </ol>

          <div className={styles.contact}>
            <p className={styles.contactLabel}>Kontak langsung</p>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <Mail size={18} strokeWidth={1.75} />
                </span>
                <span className={styles.contactText}>
                  <span className={styles.contactKind}>Email</span>
                  <span className={styles.contactValue}>halo@rakapratama.id</span>
                </span>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <Phone size={18} strokeWidth={1.75} />
                </span>
                <span className={styles.contactText}>
                  <span className={styles.contactKind}>WhatsApp</span>
                  <span className={styles.contactValue}>
                    +62 812-8490-2177
                  </span>
                </span>
              </li>
            </ul>
            <p className={styles.contactNote}>
              Slot sesi diagnosa terbatas tiap bulan agar kualitas
              pendampingan tetap fokus.
            </p>
          </div>
        </div>

        <div className={styles.formCard}>
          <form
            className={styles.form}
            aria-label="Form konsultasi"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className={styles.formHeader}>
              <h3 className={styles.formTitle}>Formulir Konsultasi</h3>
              <p className={styles.formIntro}>
                Kolom bertanda (wajib) harus diisi. Kolom lain boleh
                dikosongkan.
              </p>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-name">
                Nama <span className={styles.requirement}>(wajib)</span>
              </label>
              <input
                id="kontak-name"
                className={joinClasses(
                  styles.control,
                  errors.name && styles.controlInvalid,
                )}
                type="text"
                name="name"
                autoComplete="name"
                required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={
                  errors.name ? 'kontak-name-error' : undefined
                }
                onChange={() => handleFieldChange('name')}
              />
              {errors.name ? (
                <p id="kontak-name-error" className={styles.fieldError}>
                  <CircleAlert
                    className={styles.fieldErrorIcon}
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{errors.name}</span>
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-email">
                Email <span className={styles.requirement}>(wajib)</span>
              </label>
              <input
                id="kontak-email"
                className={joinClasses(
                  styles.control,
                  errors.email && styles.controlInvalid,
                )}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={
                  errors.email ? 'kontak-email-error' : undefined
                }
                onChange={() => handleFieldChange('email')}
              />
              {errors.email ? (
                <p id="kontak-email-error" className={styles.fieldError}>
                  <CircleAlert
                    className={styles.fieldErrorIcon}
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{errors.email}</span>
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-whatsapp">
                Nomor WhatsApp{' '}
                <span className={styles.requirement}>(opsional)</span>
              </label>
              <input
                id="kontak-whatsapp"
                className={joinClasses(
                  styles.control,
                  errors.whatsapp && styles.controlInvalid,
                )}
                type="tel"
                name="whatsapp"
                inputMode="tel"
                autoComplete="tel"
                placeholder="08xx xxxx xxxx"
                aria-invalid={errors.whatsapp ? true : undefined}
                aria-describedby={
                  errors.whatsapp ? 'kontak-whatsapp-error' : undefined
                }
                onChange={() => handleFieldChange('whatsapp')}
              />
              {errors.whatsapp ? (
                <p id="kontak-whatsapp-error" className={styles.fieldError}>
                  <CircleAlert
                    className={styles.fieldErrorIcon}
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{errors.whatsapp}</span>
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-need">
                Kebutuhan konsultasi{' '}
                <span className={styles.requirement}>(opsional)</span>
              </label>
              <div className={styles.selectWrap}>
                <select
                  id="kontak-need"
                  className={joinClasses(styles.control, styles.select)}
                  name="need"
                  defaultValue=""
                >
                  <option value="">Pilih topik (opsional)</option>
                  {CONSULTATION_NEEDS.map((need) => (
                    <option key={need} value={need}>
                      {need}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className={styles.selectIcon}
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-message">
                Pesan / Tantangan yang dihadapi{' '}
                <span className={styles.requirement}>(opsional)</span>
              </label>
              <textarea
                id="kontak-message"
                className={joinClasses(styles.control, styles.textarea)}
                name="message"
                rows={4}
              />
            </div>

            <Button
              className={styles.submit}
              type="submit"
              fullWidth
              withArrow
            >
              Pesan Sesi Diagnosa Gratis
            </Button>

            <p className={styles.demoNote}>
              <Info
                className={styles.demoNoteIcon}
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{MESSAGES.demoNote}</span>
            </p>

            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={joinClasses(
                styles.status,
                status?.tone === 'error' && styles.statusError,
                status?.tone === 'info' && styles.statusInfo,
              )}
            >
              {status ? status.message : ''}
            </p>

            {status?.tone === 'info' ? (
              <div className={styles.infoPanel}>
                <Info
                  className={styles.infoPanelIcon}
                  size={20}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div className={styles.infoPanelBody}>
                  <p className={styles.infoPanelTitle}>
                    Formulir sudah terisi.
                  </p>
                  <p className={styles.infoPanelText}>
                    Untuk penjadwalan langsung saat mode pratinjau ini, silakan
                    kirim pesan ke <strong>halo@rakapratama.id</strong> atau
                    WhatsApp <strong>+62 812-8490-2177</strong>.
                  </p>
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  )
}
