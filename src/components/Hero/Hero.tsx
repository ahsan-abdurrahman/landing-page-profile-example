import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.content}>
        <p className={styles.eyebrow}>Konsultan pembicara profesional</p>
        <h1 id="hero-heading" className={styles.headline}>
          Bawa keahlian Anda ke <em>panggung yang tepat.</em>
        </h1>
        <p className={styles.subheadline}>
          Pendampingan untuk konsultan dan profesional yang ingin merapikan topik,
          materi, dan profil pembicaranya.
        </p>
        <a className={styles.cta} href="#kontak">
          Jadwalkan sesi konsultasi
        </a>
        <a className={styles.secondaryLink} href="#pendekatan">
          Lihat pendekatan konsultasi
        </a>
      </div>
      <div className={styles.visual}>
        <span className={styles.visualLabel}>Area foto atau video panggung</span>
        <span className={styles.visualName}>[Nama Pembicara]</span>
        <span className={styles.visualRole}>Topik utama: [isi topik Anda]</span>
      </div>
    </section>
  )
}
