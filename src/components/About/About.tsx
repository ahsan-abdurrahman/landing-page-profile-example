import { ArrowUpRight, Quote } from 'lucide-react'
import heroSpeaker from '../../assets/images/hero-speaker.jpg'
import styles from './About.module.css'

const profileFacts = [
  { label: 'Pengalaman', value: '[PENGALAMAN]' },
  { label: 'Kredensial', value: '[SERTIFIKASI / PENDIDIKAN]' },
  {
    label: 'Fokus',
    value: 'Public speaking, leadership influence, business communication',
  },
] as const

export function About() {
  return (
    <section
      id="tentang"
      className={styles.root}
      aria-labelledby="tentang-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <h2 id="tentang-title" className={`section-title ${styles.title}`}>
            Bukan sekadar belajar bicara.{' '}
            <span className={styles.titleAccent}>
              Belajar memimpin percakapan.
            </span>
          </h2>

          <p className={styles.bio}>
            [BIOGRAFI: Tulis 2-3 kalimat tentang latar belakang, keahlian, dan
            alasan Anda mendampingi pemimpin serta profesional.]
          </p>

          <div className={styles.philosophy}>
            <p className={styles.philosophyLabel}>Filosofi coaching</p>
            <p className={styles.philosophyText}>
              Komunikasi yang dipercaya lahir dari gagasan yang jernih, latihan
              yang terarah, dan keberanian untuk tampil apa adanya.
            </p>
          </div>

          <dl className={styles.facts}>
            {profileFacts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <a className={styles.cta} href="#kontak">
            <span>Diskusikan kebutuhan Anda</span>
            <ArrowUpRight
              className={styles.ctaIcon}
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className={styles.visual}>
          <figure className={styles.panel}>
            <img
              className={styles.panelImage}
              src={heroSpeaker}
              alt="Ilustrasi pembicara profesional sedang berbicara di depan mikrofon"
              width={1000}
              height={1250}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.panelTop}>
              <span className={styles.panelIcon} aria-hidden="true">
                <Quote size={24} strokeWidth={1.75} />
              </span>
            </div>

            <figcaption className={styles.panelCaption}>
              <span className={styles.panelTitle}>Raka Pratama</span>
              <span className={styles.panelNote}>
                Executive Speaking &amp; Leadership Coach, Jakarta
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
