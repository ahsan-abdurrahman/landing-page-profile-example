import { ArrowUpRight, Quote } from 'lucide-react'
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
          <p className="eyebrow">Tentang [NAMA PROFESIONAL]</p>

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
            <div className={styles.panelTop}>
              <span className={styles.panelIcon} aria-hidden="true">
                <Quote size={24} strokeWidth={1.75} />
              </span>
              <span className={styles.panelIndex} aria-hidden="true">
                05
              </span>
            </div>

            <figcaption className={styles.panelCaption}>
              <span className={styles.panelTitle}>[FOTO PROFESIONAL]</span>
              <span className={styles.panelNote}>
                Ganti dengan foto asli [NAMA PROFESIONAL]
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
