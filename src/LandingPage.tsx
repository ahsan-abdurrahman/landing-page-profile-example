import { Benefits } from './components/Benefits'
import { FinalCTA } from './components/FinalCTA'
import { Hero } from './components/Hero'
import { ProblemSolution } from './components/ProblemSolution'
import styles from './LandingPage.module.css'

export function LandingPage() {
  return (
    <div className={styles.page}>
      <p className={styles.demoNotice}>
        Contoh portofolio. Ganti informasi bertanda kurung dan contoh layanan dengan data asli sebelum tayang.
      </p>
      <header className={styles.header}>
        <a className={styles.brand} href="#awal" aria-label="Kembali ke awal halaman">
          [Nama Pembicara]
        </a>
        <nav className={styles.navigation} aria-label="Navigasi utama">
          <a href="#pendekatan">Pendekatan</a>
          <a href="#kontak">Kontak</a>
        </nav>
      </header>
      <main id="awal">
        <Hero />
        <ProblemSolution />
        <Benefits />
        <FinalCTA />
      </main>
      <footer className={styles.footer}>
        <span>[Nama Pembicara]</span>
        <a href="#awal">Kembali ke atas</a>
      </footer>
    </div>
  )
}
