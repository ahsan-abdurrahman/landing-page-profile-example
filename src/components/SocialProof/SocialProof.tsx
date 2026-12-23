import { useEffect, useRef, useState } from 'react'
import { Info, Quote, X } from 'lucide-react'
import workshop from '../../assets/images/workshop.jpg'
import styles from './SocialProof.module.css'

const testimonial = {
  quote:
    'Sebelum coaching, presentasi saya ke direksi selalu penuh catatan revisi. Setelah enam sesi, saya bisa membuka rapat dengan tenang dan keputusan disetujui di pertemuan yang sama.',
  name: 'Andini Maharani',
  role: 'Direktur Operasional, Arunika Logistik',
} as const

export function SocialProof() {
  const [infoOpen, setInfoOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const closeInfo = () => {
    setInfoOpen(false)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!infoOpen) return

    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setInfoOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [infoOpen])

  return (
    <section
      id="bukti"
      className={styles.root}
      data-reveal-scope
      aria-labelledby="bukti-title"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <h2
            id="bukti-title"
            className={`section-title ${styles.title}`}
            data-reveal
          >
            Kepercayaan Tumbuh dari Bukti,{' '}
            <span className={styles.titleAccent}>Bukan Sekadar Klaim</span>
          </h2>
        </header>

        <div className={styles.grid}>
          <figure className={styles.photo} data-reveal>
            <div className={styles.photoStage}>
              <button
                ref={triggerRef}
                type="button"
                className={styles.photoFrame}
                onClick={() => setInfoOpen(true)}
                aria-label="Lihat info tentang foto"
                aria-expanded={infoOpen}
                aria-controls="foto-info"
              >
                <img
                  className={styles.photoImage}
                  src={workshop}
                  alt="Ilustrasi suasana workshop dan diskusi profesional"
                  width={1000}
                  height={667}
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.photoCue} aria-hidden="true">
                  <Info size={16} strokeWidth={2} />
                  Info foto
                </span>
              </button>

              {infoOpen && (
                <div
                  className={styles.infoOverlay}
                  onMouseDown={(event) => {
                    if (event.target === event.currentTarget) closeInfo()
                  }}
                >
                  <div
                    id="foto-info"
                    className={styles.infoSheet}
                    role="dialog"
                    aria-modal="false"
                    aria-labelledby="foto-info-title"
                    aria-describedby="foto-info-body"
                  >
                    <div className={styles.infoHead}>
                      <h3
                        id="foto-info-title"
                        className={styles.infoTitle}
                      >
                        Tentang foto ini
                      </h3>
                      <button
                        ref={closeRef}
                        type="button"
                        className={styles.infoClose}
                        onClick={closeInfo}
                        aria-label="Tutup info foto"
                      >
                        <X size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                    <p id="foto-info-body" className={styles.infoBody}>
                      Suasana sesi workshop: peserta duduk melingkar, berdiskusi,
                      dan mencatat masukan. Foto ini ilustrasi stok dari Pexels
                      (karya Pavel Danilyuk), bukan dokumentasi klien atau
                      kegiatan Raka Pratama.
                    </p>
                  </div>
                </div>
              )}
            </div>
            <figcaption className={styles.caption}>
              Foto ilustrasi stok (Pexels/Pavel Danilyuk). Bukan dokumentasi
              klien atau kegiatan Raka Pratama.
            </figcaption>
          </figure>

          <div className={styles.proof}>
            <figure
              className={styles.testimonial}
              data-reveal
              aria-label="Testimoni klien"
            >
              <Quote
                className={styles.quoteIcon}
                size={44}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <blockquote className={styles.quote}>
                <p>{testimonial.quote}</p>
              </blockquote>
              <figcaption className={styles.attribution}>
                <span className={styles.clientName}>{testimonial.name}</span>
                <span className={styles.clientRole}>{testimonial.role}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
