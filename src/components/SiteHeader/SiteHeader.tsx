import { useEffect, useRef, useState } from 'react'
import { Menu, MessageSquareQuote, X } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import styles from './SiteHeader.module.css'

const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pendekatan', href: '#pendekatan' },
] as const

const MOBILE_MENU_ID = 'navigasi-mobile'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`${styles.root}${scrolled ? ` ${styles.scrolled}` : ''}`}
      data-scrolled={scrolled ? 'true' : 'false'}
    >
      <div className={`container ${styles.inner}`}>
        <a className={styles.brand} href="#awal" onClick={closeMenu}>
          <span className={styles.monogram} aria-hidden="true">
            <MessageSquareQuote size={20} strokeWidth={2} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>Raka Pratama</span>
            <span className={styles.brandRole}>
              Executive Speaking &amp; Leadership Coach
            </span>
          </span>
        </a>

        <nav className={styles.desktopNav} aria-label="Navigasi utama">
          <ul className={styles.desktopList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className={styles.navLink} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="#kontak" className={styles.cta}>
            Konsultasi
          </ButtonLink>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={24} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu size={24} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      <div id={MOBILE_MENU_ID} className={styles.mobilePanel} hidden={!menuOpen}>
        <nav
          className={`container ${styles.mobileInner}`}
          aria-label="Navigasi mobile"
        >
          <ul className={styles.mobileList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className={styles.mobileLink}
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink
            href="#kontak"
            fullWidth
            className={styles.mobileCta}
            onClick={closeMenu}
          >
            Konsultasi
          </ButtonLink>
        </nav>
      </div>
    </header>
  )
}
