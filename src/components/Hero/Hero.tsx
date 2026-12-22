import { useLayoutEffect, useRef, useState } from 'react'
import heroSpeaker from '../../assets/images/hero-speaker.jpg'
import { ButtonLink } from '../ui/Button'
import styles from './Hero.module.css'

const meta = [
  'Konsultasi 1:1',
  'Public speaking',
  'Leadership',
  'Business communication',
] as const

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const [revealPhase, setRevealPhase] = useState<
    'pending' | 'active' | null
  >(null)

  useLayoutEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      return
    }

    setRevealPhase('pending')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealPhase('active')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={rootRef}
      className={styles.root}
      data-reveal={revealPhase ?? undefined}
      aria-labelledby="hero-title"
    >
      <div className={styles.ringsCorner} aria-hidden="true" />
      <div className={styles.ringsMedia} aria-hidden="true" />

      <div className={`${styles.inner} container`}>
        <div className={styles.copy}>
          <h1 className={styles.title} id="hero-title">
            <span className={`${styles.titleLine} ${styles.revealItem}`}>
              Sudah kompeten.
            </span>{' '}
            <span className={`${styles.titleLine} ${styles.revealItem}`}>
              Saatnya{' '}
              <span className={styles.accent}>dipercaya saat berbicara.</span>
            </span>
          </h1>

          <p className={`${styles.lead} ${styles.revealItem}`}>
            Pendampingan komunikasi untuk pemimpin, profesional, dan calon
            pembicara yang ingin menyampaikan gagasan dengan jelas, membangun
            kepercayaan, dan meninggalkan kesan.
          </p>

          <div className={`${styles.actions} ${styles.revealItem}`}>
            <ButtonLink href="#kontak" variant="primary" withArrow>
              Pesan Sesi Diagnosa Gratis
            </ButtonLink>
            <ButtonLink href="#pendekatan" variant="ghost" withArrow>
              Lihat Metode C.L.A.R.I.T.Y.
            </ButtonLink>
          </div>

          <ul
            className={`${styles.meta} ${styles.revealItem}`}
            aria-label="Fokus pendampingan"
          >
            {meta.map((item) => (
              <li key={item} className={styles.metaItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.media} ${styles.revealItem}`}>
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <img
                className={styles.image}
                src={heroSpeaker}
                alt="Ilustrasi pembicara profesional sedang berbicara di depan mikrofon"
                width={1000}
                height={1250}
                fetchPriority="high"
                decoding="sync"
              />
            </div>
            <figcaption className={styles.caption}>
              Foto ilustrasi stok (Pexels/Jitte Davidson), bukan foto Raka
              Pratama.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
