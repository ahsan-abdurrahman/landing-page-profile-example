import { ArrowUpRight } from 'lucide-react'
import heroSpeaker from '../../assets/images/hero-speaker.jpg'
import styles from './About.module.css'

const profileFacts = [
  {
    label: 'Pengalaman',
    value: '12 tahun',
    detail: '180+ klien eksekutif',
  },
  {
    label: 'Kredensial',
    value: 'ICF PCC',
    detail: 'MBA, Universitas Indonesia',
  },
  {
    label: 'Fokus',
    value:
      'Public Speaking, Leadership, Business Communication',
  },
] as const

export function About() {
  return (
    <section
      id="tentang"
      className={styles.root}
      data-reveal-scope
      aria-labelledby="tentang-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <h2
            id="tentang-title"
            className={`section-title ${styles.title}`}
            data-reveal
          >
            Bukan sekadar belajar bicara.{' '}
            <span className={styles.titleAccent}>
              Belajar memimpin percakapan.
            </span>
          </h2>

          <p className={styles.bio} data-reveal>
            Raka Pratama adalah executive speaking coach yang mendampingi
            direktur, founder, dan pemimpin senior untuk tampil jelas dan
            meyakinkan di ruang dengan taruhan tinggi. Dalam 12 tahun, ia telah
            membantu lebih dari 180 profesional menyusun pesan, mengelola suara
            dan bahasa tubuh, serta menghadapi tanya-jawab sulit. Pendekatannya
            berbasis materi nyata klien: latihan terarah, simulasi, dan umpan
            balik langsung sampai kebiasaan baru terasa alami.
          </p>

          <dl className={styles.facts} data-reveal>
            {profileFacts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
                {'detail' in fact ? (
                  <dd className={styles.factDetail}>{fact.detail}</dd>
                ) : null}
              </div>
            ))}
          </dl>

          <a className={styles.cta} href="#kontak" data-reveal>
            <span>Ceritakan tantangan komunikasi Anda</span>
            <ArrowUpRight
              className={styles.ctaIcon}
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className={styles.visual} data-reveal>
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
