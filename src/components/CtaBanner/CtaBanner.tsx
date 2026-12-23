import { ButtonLink } from '../ui/Button'
import styles from './CtaBanner.module.css'

export function CtaBanner() {
  return (
    <section
      className={`${styles.root} on-dark`}
      data-reveal-scope
      aria-labelledby="cta-banner-title"
    >
      <div className={`container ${styles.inner}`}>
        <h2 id="cta-banner-title" className={styles.title} data-reveal>
          Siap tampil lebih percaya diri hari ini?
        </h2>
        <p className={styles.lead} data-reveal>
          Sesi Diagnosa Gratis 20 menit via Zoom. Rahasia, tanpa komitmen, dan
          langsung membahas situasi nyata Anda.
        </p>
        <div className={styles.actions} data-reveal>
          <ButtonLink
            href="#kontak"
            variant="onDark"
            withArrow
            className={styles.button}
          >
            Pesan Sesi Diagnosa Gratis
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
