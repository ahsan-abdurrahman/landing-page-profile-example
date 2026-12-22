import heroSpeaker from '../../assets/images/hero-speaker.jpg'
import { ButtonLink } from '../ui/Button'
import styles from './Hero.module.css'

const meta = [
  'Konsultasi 1:1',
  'Public speaking',
  'Leadership',
  'Business communication',
]

export function Hero() {
  return (
    <section className={styles.root} aria-labelledby="hero-title">
      <div className={styles.ringsCorner} aria-hidden="true" />
      <div className={styles.ringsMedia} aria-hidden="true" />

      <div className={`${styles.inner} container`}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} eyebrow`}>
            Speaking &amp; Leadership Coaching
          </p>

          <h1 className={styles.title} id="hero-title">
            <span className={styles.titleLine}>Sudah kompeten.</span>{' '}
            <span className={styles.titleLine}>
              Saatnya{' '}
              <span className={styles.accent}>dipercaya saat berbicara.</span>
            </span>
          </h1>

          <p className={styles.lead}>
            Pendampingan komunikasi untuk pemimpin, profesional, dan calon
            pembicara yang ingin menyampaikan gagasan dengan jelas, membangun
            kepercayaan, dan meninggalkan kesan.
          </p>

          <div className={styles.actions}>
            <ButtonLink href="#kontak" variant="primary" withArrow>
              Jadwalkan Konsultasi
            </ButtonLink>
            <ButtonLink href="#pendekatan" variant="ghost" withArrow>
              Lihat pendekatan
            </ButtonLink>
          </div>

          <ul className={styles.meta} aria-label="Fokus pendampingan">
            {meta.map((item) => (
              <li key={item} className={styles.metaItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.media}>
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <img
                className={styles.image}
                src={heroSpeaker}
                alt="Ilustrasi pembicara profesional sedang berbicara di depan mikrofon"
                width={1000}
                height={1250}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className={styles.caption}>
              Foto ilustrasi stok (Pexels/Jitte Davidson), bukan foto [NAMA
              PROFESIONAL].
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
