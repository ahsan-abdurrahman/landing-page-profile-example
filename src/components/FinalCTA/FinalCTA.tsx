import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent, KeyboardEvent } from 'react'
import { Check, ChevronDown, CircleAlert, Info } from 'lucide-react'
import { Button, ButtonLink } from '../ui'
import styles from './FinalCTA.module.css'

type FieldName = 'name' | 'email' | 'whatsapp' | 'need' | 'needOther'
type FieldErrors = Partial<Record<FieldName, string>>
type StatusState = { tone: 'error'; message: string } | null
type Submission = { firstName: string; topic: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_SEPARATORS = /[\s+-]/g
const PHONE_DIGITS = /^\d{9,15}$/

const MESSAGES = {
  requiredMissing:
    'Lengkapi bagian yang wajib diisi terlebih dahulu. Kolom bertanda * harus diisi.',
  nameRequired: 'Nama wajib diisi.',
  emailRequired: 'Email wajib diisi.',
  emailInvalid: 'Masukkan alamat email yang valid.',
  whatsappInvalid:
    'Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.',
  needRequired: 'Kebutuhan konsultasi wajib dipilih.',
  needOtherRequired: 'Tuliskan kebutuhan Anda.',
  demoNote:
    'Sesi 20 menit gratis, rahasia, tanpa komitmen. Balasan maksimal 1×24 jam.',
} as const

const CONFETTI = [
  { x: '-74px', y: '-58px', delay: '0ms', color: 'var(--color-primary)' },
  { x: '-102px', y: '4px', delay: '70ms', color: 'var(--color-accent)' },
  { x: '-66px', y: '62px', delay: '30ms', color: 'var(--color-success)' },
  { x: '-24px', y: '-86px', delay: '90ms', color: 'var(--color-primary-dark)' },
  { x: '28px', y: '84px', delay: '50ms', color: 'var(--color-primary)' },
  { x: '76px', y: '-60px', delay: '110ms', color: 'var(--color-success)' },
  { x: '102px', y: '2px', delay: '20ms', color: 'var(--color-primary)' },
  { x: '68px', y: '58px', delay: '80ms', color: 'var(--color-accent)' },
] as const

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

function RequiredMark() {
  return (
    <>
      <span className={styles.requirement} aria-hidden="true">
        *
      </span>
      <span className="visually-hidden"> (wajib)</span>
    </>
  )
}

const LISTBOX_ID = 'kontak-need-listbox'
const optionId = (index: number) => `kontak-need-option-${index}`

type TopicSelectProps = {
  value: string
  onChange: (value: string) => void
  invalid?: boolean
}

function TopicSelect({ value, onChange, invalid }: TopicSelectProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const selectedIndex = CONSULTATION_NEEDS.findIndex(
    (need) => need === value,
  )

  const close = (returnFocus = false) => {
    setOpen(false)
    setActiveIndex(-1)
    if (returnFocus) triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
        setActiveIndex(-1)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [open])

  const commit = (index: number) => {
    onChange(CONSULTATION_NEEDS[index])
    setOpen(false)
    setActiveIndex(-1)
    triggerRef.current?.focus()
  }

  const openWith = (index: number) => {
    setOpen(true)
    setActiveIndex(index)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const count = CONSULTATION_NEEDS.length

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        const fallback = event.key === 'ArrowDown' ? 0 : count - 1
        openWith(selectedIndex >= 0 ? selectedIndex : fallback)
        return
      }
      const step = event.key === 'ArrowDown' ? 1 : -1
      const base =
        activeIndex < 0
          ? step === 1
            ? -1
            : count
          : activeIndex
      setActiveIndex((base + step + count) % count)
      return
    }

    if (event.key === 'Home' || event.key === 'End') {
      if (!open) return
      event.preventDefault()
      setActiveIndex(event.key === 'Home' ? 0 : count - 1)
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!open) {
        openWith(selectedIndex >= 0 ? selectedIndex : 0)
      } else if (activeIndex >= 0) {
        commit(activeIndex)
      } else {
        close(true)
      }
      return
    }

    if (event.key === 'Escape' && open) {
      event.preventDefault()
      close(true)
      return
    }

    if (event.key === 'Tab') {
      setOpen(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div ref={rootRef} className={styles.selectWrap}>
      <input type="hidden" name="need" value={value} />
      <button
        ref={triggerRef}
        id="kontak-need"
        type="button"
        role="combobox"
        className={joinClasses(
          styles.control,
          styles.select,
          invalid && styles.controlInvalid,
        )}
        aria-labelledby="kontak-need-label"
        aria-required="true"
        aria-invalid={invalid ? true : undefined}
        aria-describedby={invalid ? 'kontak-need-error' : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? LISTBOX_ID : undefined}
        aria-activedescendant={
          open && activeIndex >= 0 ? optionId(activeIndex) : undefined
        }
        onClick={() => (open ? close() : openWith(selectedIndex))}
        onKeyDown={handleKeyDown}
      >
        <span>{value}</span>
        <ChevronDown
          className={joinClasses(styles.selectIcon, open && styles.selectIconOpen)}
          size={18}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul id={LISTBOX_ID} className={styles.listbox} role="listbox">
          {CONSULTATION_NEEDS.map((need, index) => {
            const selected = index === selectedIndex
            const active = index === activeIndex
            return (
              <li
                key={need}
                id={optionId(index)}
                role="option"
                aria-selected={selected}
                className={joinClasses(
                  styles.option,
                  active && styles.optionActive,
                  selected && styles.optionSelected,
                )}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => commit(index)}
              >
                <span>{need}</span>
                {selected ? (
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

function SuccessPanel({
  submission,
  onReset,
}: {
  submission: Submission
  onReset: () => void
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div className={styles.success}>
      <div className={styles.successStage} aria-hidden="true">
        <span className={styles.successRing} />
        <span className={styles.successRing} />
        {CONFETTI.map((piece) => (
          <span
            key={`${piece.x}-${piece.y}`}
            className={styles.confetti}
            style={
              {
                '--x': piece.x,
                '--y': piece.y,
                '--delay': piece.delay,
                '--dot': piece.color,
              } as CSSProperties
            }
          />
        ))}
        <span className={styles.successBadge}>
          <svg
            className={styles.successCheck}
            viewBox="0 0 56 56"
            fill="none"
          >
            <circle
              className={styles.checkCircle}
              cx="28"
              cy="28"
              r="25"
            />
            <path
              className={styles.checkPath}
              d="M17 29l7.5 7.5L39 21"
            />
          </svg>
        </span>
      </div>

      <p className={styles.successChip}>Formulir lengkap</p>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className={styles.successTitle}
      >
        Terima kasih{submission.firstName ? `, ${submission.firstName}` : ''}!
      </h3>
      <p className={styles.successLead}>
        Isian Anda sudah lengkap. Tinggal satu langkah untuk mengunci jadwal
        Sesi Diagnosa Gratis Anda.
      </p>

      <p className={styles.successTopic}>
        <span className={styles.successTopicLabel}>Topik</span>
        <span className={styles.successTopicValue}>{submission.topic}</span>
      </p>

      <ol className={styles.successSteps}>
        <li className={joinClasses(styles.successStep, styles.successStepDone)}>
          <span className={styles.successStepIndex}>01</span>
          <span>Formulir lengkap</span>
          <Check
            className={styles.successStepMark}
            size={16}
            strokeWidth={2.4}
            aria-hidden="true"
          />
        </li>
        <li className={joinClasses(styles.successStep, styles.successStepNow)}>
          <span className={styles.successStepIndex}>02</span>
          <span>Konfirmasi jadwal lewat email atau WhatsApp</span>
        </li>
        <li className={styles.successStep}>
          <span className={styles.successStepIndex}>03</span>
          <span>Sesi Diagnosa Gratis 20 menit via Zoom</span>
        </li>
      </ol>

      <div className={joinClasses(styles.infoPanel, styles.successNote)}>
        <Info
          className={styles.infoPanelIcon}
          size={20}
          strokeWidth={2}
          aria-hidden="true"
        />
        <div className={styles.infoPanelBody}>
          <p className={styles.infoPanelTitle}>
            Mode pratinjau: data belum terkirim
          </p>
          <p className={styles.infoPanelText}>
            Formulir ini belum terhubung ke email atau CRM, jadi data Anda
            tidak tersimpan. Untuk menjadwalkan sesi, kirim pesan ke{' '}
            <strong>halo@rakapratama.id</strong> atau WhatsApp{' '}
            <strong>+62 812-8490-2177</strong>.
          </p>
        </div>
      </div>

      <div className={styles.successActions}>
        <ButtonLink href="#awal" withArrow fullWidth>
          Kembali ke Beranda
        </ButtonLink>
        <Button variant="secondary" fullWidth onClick={onReset}>
          Isi formulir lagi
        </Button>
      </div>
    </div>
  )
}

export function FinalCTA() {
  const [need, setNeed] = useState('')
  const [needOther, setNeedOther] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<StatusState>(null)
  const [submission, setSubmission] = useState<Submission | null>(null)

  function handleReset() {
    setSubmission(null)
    setNeed('')
    setNeedOther('')
    setErrors({})
    setStatus(null)
  }
  function handleNeedChange(next: string) {
    setNeed(next)
    handleFieldChange('need')
    handleFieldChange('needOther')
    if (next !== 'Lainnya') {
      setNeedOther('')
    }
  }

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
    const needOtherValue = needOther.trim()

    const nameMissing = name === ''
    const emailMissing = email === ''
    const emailInvalid = !emailMissing && !EMAIL_PATTERN.test(email)
    const needMissing = need === ''
    const whatsappInvalid = whatsapp !== '' && !isValidWhatsApp(whatsapp)
    const needOtherMissing = need === 'Lainnya' && needOtherValue === ''

    const nextErrors: FieldErrors = {}
    if (nameMissing) {
      nextErrors.name = MESSAGES.nameRequired
    }
    if (emailMissing) {
      nextErrors.email = MESSAGES.emailRequired
    } else if (emailInvalid) {
      nextErrors.email = MESSAGES.emailInvalid
    }
    if (needMissing) {
      nextErrors.need = MESSAGES.needRequired
    }
    if (whatsappInvalid) {
      nextErrors.whatsapp = MESSAGES.whatsappInvalid
    }
    if (needOtherMissing) {
      nextErrors.needOther = MESSAGES.needOtherRequired
    }
    setErrors(nextErrors)

    const requiredMissing = nameMissing || emailMissing || needMissing
    const firstError = requiredMissing
      ? MESSAGES.requiredMissing
      : nextErrors.email ??
        nextErrors.whatsapp ??
        nextErrors.needOther

    if (firstError) {
      setStatus({ tone: 'error', message: firstError })
      return
    }

    setStatus(null)
    setSubmission({
      firstName: name.split(/\s+/)[0] ?? '',
      topic: need === 'Lainnya' ? needOtherValue : need,
    })
  }

  return (
    <section
      id="kontak"
      className={joinClasses(styles.root, 'on-dark')}
      data-reveal-scope
      aria-labelledby="kontak-title"
    >
      <div className={joinClasses(styles.inner, 'container')}>
        <div className={styles.copy}>
          <h2
            id="kontak-title"
            className={`section-title ${styles.title}`}
            data-reveal
          >
            Ceritakan tantangan Anda. Mulai dari sesi gratis 20 menit.
          </h2>

          <ol className={styles.steps} data-reveal>
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className={styles.step}>
                <span className={styles.stepNumber}>{step.number}</span>
                <span className={styles.stepText}>{step.text}</span>
              </li>
            ))}
          </ol>

        </div>

        <div className={styles.formCard} data-reveal>
          {submission ? (
            <SuccessPanel submission={submission} onReset={handleReset} />
          ) : (
          <form
            className={styles.form}
            aria-label="Form konsultasi"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className={styles.formHeader}>
              <h3 className={styles.formTitle}>Formulir Konsultasi</h3>
              <p className={styles.formIntro}>
                Kolom bertanda <span className={styles.requirement}>*</span>{' '}
                wajib diisi. Kolom lain boleh dikosongkan.
              </p>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-name">
                Nama <RequiredMark />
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
                Email <RequiredMark />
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
                Nomor WhatsApp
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
              <span className={styles.label} id="kontak-need-label">
                Kebutuhan konsultasi <RequiredMark />
              </span>
              <TopicSelect
                value={need}
                onChange={handleNeedChange}
                invalid={Boolean(errors.need)}
              />
              {errors.need ? (
                <p id="kontak-need-error" className={styles.fieldError}>
                  <CircleAlert
                    className={styles.fieldErrorIcon}
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{errors.need}</span>
                </p>
              ) : null}
            </div>

            {need === 'Lainnya' ? (
              <div className={styles.field}>
                <label className={styles.label} htmlFor="kontak-need-other">
                  Sebutkan kebutuhan Anda <RequiredMark />
                </label>
                <input
                  id="kontak-need-other"
                  className={joinClasses(
                    styles.control,
                    errors.needOther && styles.controlInvalid,
                  )}
                  type="text"
                  name="needOther"
                  value={needOther}
                  placeholder="Tuliskan topik atau kebutuhan Anda"
                  required
                  aria-invalid={errors.needOther ? true : undefined}
                  aria-describedby={
                    errors.needOther ? 'kontak-need-other-error' : undefined
                  }
                  onChange={(event) => {
                    setNeedOther(event.target.value)
                    handleFieldChange('needOther')
                  }}
                />
                {errors.needOther ? (
                  <p
                    id="kontak-need-other-error"
                    className={styles.fieldError}
                  >
                    <CircleAlert
                      className={styles.fieldErrorIcon}
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{errors.needOther}</span>
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className={styles.field}>
              <label className={styles.label} htmlFor="kontak-message">
                Pesan / Tantangan yang dihadapi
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
              )}
            >
              {status ? status.message : ''}
            </p>
          </form>
          )}
        </div>
      </div>
    </section>
  )
}
