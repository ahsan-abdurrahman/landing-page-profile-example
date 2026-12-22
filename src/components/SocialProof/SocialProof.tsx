import { Quote } from 'lucide-react'
import workshop from '../../assets/images/workshop.jpg'
import styles from './SocialProof.module.css'

const logoPlaceholders = ['[LOGO KLIEN 1]', '[LOGO KLIEN 2]', '[LOGO KLIEN 3]']

export function SocialProof() {
  return (
    <section id="bukti" className={styles.root} aria-labelledby="bukti-title">
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <p className="eyebrow">Bukti &amp; Kepercayaan</p>
            <h2 id="bukti-title" className={`section-title ${styles.title}`}>
              Kepercayaan Tumbuh dari Bukti,{' '}
              <span className={styles.titleAccent}>Bukan Sekadar Klaim.</span>
            </h2>
          </div>
          <p className={`section-lead ${styles.lead}`}>
            Bagian ini disiapkan untuk menampilkan pengalaman nyata bersama klien. Selama data belum tersedia, semua bukti ditandai sebagai placeholder.
          </p>
        </header>

        <div className={styles.grid}>
          <figure className={styles.photo}>
            <div className={styles.photoFrame}>
              <img
                className={styles.photoImage}
                src={workshop}
                alt="Ilustrasi suasana workshop dan diskusi profesional"
                width={1000}
                height={667}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className={styles.caption}>
              Foto ilustrasi stok (Pexels/Pavel Danilyuk). Bukan dokumentasi klien atau kegiatan [NAMA PROFESIONAL].
            </figcaption>
          </figure>

          <div className={styles.proof}>
            <figure
              className={styles.testimonial}
              aria-label="Placeholder testimoni klien"
            >
              <Quote
                className={styles.quoteIcon}
                size={44}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <blockquote className={styles.quote}>
                <p>[PLACEHOLDER: TESTIMONIAL KLIEN]</p>
              </blockquote>
              <figcaption className={styles.attribution}>
                <span className={styles.clientName}>[NAMA KLIEN]</span>
                <span className={styles.clientRole}>[JABATAN, PERUSAHAAN]</span>
              </figcaption>
            </figure>

            <div className={styles.logos}>
              <h3 className={styles.logosTitle}>Klien yang telah bekerja sama</h3>
              <ul className={styles.logoGrid} aria-label="Placeholder logo klien">
                {logoPlaceholders.map((label) => (
                  <li key={label} className={styles.logoBox}>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
