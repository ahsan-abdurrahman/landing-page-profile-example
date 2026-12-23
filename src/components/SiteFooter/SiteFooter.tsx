import { ArrowUp, MessageSquareQuote, Monitor, Moon, Sun } from 'lucide-react'
import { useTheme, type ThemePreference } from '../../hooks/useTheme'
import styles from './SiteFooter.module.css'

const THEME_OPTIONS: Array<{
  value: ThemePreference
  label: string
  icon: typeof Monitor
}> = [
  { value: 'system', label: 'Default', icon: Monitor },
  { value: 'light', label: 'Terang', icon: Sun },
  { value: 'dark', label: 'Gelap', icon: Moon },
]

const footerNav = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pendekatan', href: '#pendekatan' },
  { label: 'Bukti', href: '#bukti' },
  { label: 'FAQ', href: '#faq' },
] as const

const footerServices = [
  { label: 'Public Speaking', href: '#layanan' },
  { label: 'Leadership Influence', href: '#layanan' },
  { label: 'Business Communication', href: '#layanan' },
  { label: 'In-House Executive Workshop', href: '#pendekatan' },
] as const

const ICON_PATHS = {
  instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  x: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  youtube:
    'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
} as const

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/rakapratama/',
    path: ICON_PATHS.instagram,
    tone: styles.socialInstagram,
  },
  {
    label: 'X',
    href: 'https://x.com/rakapratama',
    path: ICON_PATHS.x,
    tone: styles.socialX,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rakapratama/',
    path: ICON_PATHS.linkedin,
    tone: styles.socialLinkedin,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@rakapratama',
    path: ICON_PATHS.youtube,
    tone: styles.socialYoutube,
  },
] as const

export function SiteFooter() {
  const { preference, setPreference } = useTheme()

  return (
    <footer className={`${styles.root} on-dark`} data-reveal-scope>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brandColumn} data-reveal>
            <a className={styles.brand} href="#awal">
              <span className={styles.monogram} aria-hidden="true">
                <MessageSquareQuote size={24} strokeWidth={2} />
              </span>
              <span className={styles.brandText}>
                <span className={styles.brandName}>Raka Pratama</span>
                <span className={styles.brandRole}>
                  Executive Speaking &amp; Leadership Coach
                </span>
              </span>
            </a>
            <p className={styles.description}>
              Pendampingan komunikasi untuk pemimpin, profesional, dan calon
              pembicara yang ingin tampil jelas dan dipercaya.
            </p>
            <p className={styles.location}>
              Jakarta, Indonesia • Sesi online &amp; tatap muka
            </p>
          </div>

          <div className={styles.column} data-reveal>
            <p className={styles.columnLabel}>Navigasi</p>
            <nav aria-label="Navigasi footer">
              <ul className={styles.linkList}>
                {footerNav.map((item) => (
                  <li key={item.href} className={styles.linkItem}>
                    <a className={styles.link} href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.column} data-reveal>
            <p className={styles.columnLabel}>Layanan</p>
            <nav aria-label="Layanan footer">
              <ul className={styles.linkList}>
                {footerServices.map((item) => (
                  <li key={item.label} className={styles.linkItem}>
                    <a className={styles.link} href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.column} data-reveal>
            <p className={styles.columnLabel}>Kontak</p>
            <ul className={styles.linkList}>
              <li className={styles.linkItem}>
                <a className={styles.link} href="#kontak">
                  Konsultasi
                </a>
              </li>
            </ul>

            <dl className={styles.contactList}>
              <div className={styles.contactItem}>
                <dt className={styles.contactLabel}>Email</dt>
                <dd className={styles.contactValue}>halo@rakapratama.id</dd>
              </div>
              <div className={styles.contactItem}>
                <dt className={styles.contactLabel}>WhatsApp</dt>
                <dd className={styles.contactValue}>+62 812-8490-2177</dd>
              </div>
            </dl>

            <div className={styles.socialGroup}>
              <p className={styles.columnLabel}>Sosial</p>
              <ul className={styles.socialList} aria-label="Tautan media sosial">
                {socialLinks.map(({ label, href, path, tone }) => (
                  <li key={label} className={styles.socialItem}>
                    <a
                      className={`${styles.socialLink} ${tone}`}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                    >
                      <svg
                        width={22}
                        height={22}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom} data-reveal>
          <div className={styles.legal}>
            <p className={styles.copyright}>
              © 2026 Raka Pratama. Hak cipta dilindungi.
            </p>
            <p className={styles.demoNote}>
              Data profil dan testimoni menggunakan data dummy untuk pratinjau.
            </p>
          </div>
          <div className={styles.themeGroup} role="group" aria-label="Tema tampilan">
            <div className={styles.themeControl}>
              {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  className={styles.themeButton}
                  aria-pressed={preference === value}
                  title={label}
                  onClick={() => setPreference(value)}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span className="visually-hidden">{label}</span>
                </button>
              ))}
            </div>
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
