import heroSpeaker from '../../assets/images/hero-speaker.jpg'
import { ButtonLink } from '../ui/Button'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.root} data-hero aria-labelledby="hero-title">
      <div
        className={styles.ringsCorner}
        data-hero-ring="slow"
        aria-hidden="true"
      />
      <div
        className={styles.ringsMedia}
        data-hero-ring="fast"
        aria-hidden="true"
      />

      <div className={`${styles.inner} container`}>
        <div className={styles.copy} data-hero-copy>
          <h1 className={styles.title} id="hero-title">
            <span className={styles.titleMask}>
              <span className={styles.titleLine} data-hero-line>
                Sudah kompeten.
              </span>
            </span>{' '}
            <span className={styles.titleMask}>
              <span className={styles.titleLine} data-hero-line>
                Saatnya{' '}
                <span className={styles.accent}>
                  dipercaya saat berbicara
                </span>
              </span>
            </span>
          </h1>

          <p className={styles.lead} data-hero-item>
            Pendampingan komunikasi untuk pemimpin, profesional, dan calon
            pembicara yang ingin menyampaikan gagasan dengan jelas, membangun
            kepercayaan, dan meninggalkan kesan.
          </p>

          <div className={styles.actions} data-hero-item>
            <ButtonLink href="#kontak" variant="primary" withArrow>
              Pesan Sesi Diagnosa Gratis
            </ButtonLink>
            <ButtonLink href="#pendekatan" variant="ghost" withArrow>
              Lihat Metode C.L.A.R.I.T.Y.
            </ButtonLink>
          </div>
        </div>

        <div className={styles.media} data-hero-media>
          <figure className={styles.figure} data-hero-parallax>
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
