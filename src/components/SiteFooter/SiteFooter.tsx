import { ArrowUp, MessageSquareQuote } from 'lucide-react'
import styles from './SiteFooter.module.css'

const footerNav = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pendekatan', href: '#pendekatan' },
  { label: 'Konsultasi', href: '#kontak' },
]

const socialPlaceholders = ['[INSTAGRAM]', '[LINKEDIN]', '[YOUTUBE]']

export function SiteFooter() {
  return (
    <footer className={`${styles.root} on-dark`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <a className={styles.brand} href="#awal">
              <span className={styles.monogram} aria-hidden="true">
                <MessageSquareQuote size={24} strokeWidth={2} />
              </span>
              <span className={styles.brandText}>
                <span className={styles.brandName}>[NAMA PROFESIONAL]</span>
                <span className={styles.brandRole}>
                  Speaker &amp; Leadership Coach
                </span>
              </span>
            </a>
            <p className={styles.description}>
              Pendampingan komunikasi untuk pemimpin, profesional, dan calon
              pembicara yang ingin tampil jelas dan dipercaya.
            </p>
          </div>

          <div className={styles.column}>
            <p className={styles.columnLabel}>Navigasi</p>
            <nav aria-label="Navigasi footer">
              <ul className={styles.navList}>
                {footerNav.map((item) => (
                  <li key={item.href} className={styles.navItem}>
                    <a className={styles.navLink} href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.column}>
            <div>
              <p className={styles.columnLabel}>Kontak</p>
              <dl className={styles.contactList}>
                <div className={styles.contactItem}>
                  <dt className={styles.contactLabel}>Email</dt>
                  <dd className={styles.contactValue}>[EMAIL KONTAK]</dd>
                </div>
                <div className={styles.contactItem}>
                  <dt className={styles.contactLabel}>WhatsApp</dt>
                  <dd className={styles.contactValue}>[NOMOR WHATSAPP]</dd>
                </div>
              </dl>
            </div>

            <div className={styles.socialGroup}>
              <p className={styles.columnLabel}>Sosial</p>
              <ul
                className={styles.socialList}
                aria-label="Placeholder tautan sosial"
              >
                {socialPlaceholders.map((label) => (
                  <li key={label} className={styles.socialItem}>
                    {label}
                  </li>
                ))}
              </ul>
              <p className={styles.socialNote}>
                Placeholder tautan sosial. URL asli belum tersedia.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.legal}>
            <p className={styles.copyright}>
              © 2026 [NAMA PROFESIONAL]. Hak cipta dilindungi.
            </p>
            <p className={styles.demoNote}>
              Halaman demo. Ganti semua placeholder sebelum tayang.
            </p>
          </div>
          <a className={styles.backToTop} href="#awal">
            <span>Kembali ke atas</span>
            <ArrowUp
              className={styles.backToTopIcon}
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
