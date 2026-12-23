import { Handshake, Mic2, UsersRound, type LucideIcon } from 'lucide-react'
import styles from './Audience.module.css'

type Need = {
  number: string
  icon: LucideIcon
  title: string
  description: string
  focus: string
}

const NEEDS: Need[] = [
  {
    number: '01',
    icon: Mic2,
    title: 'Presentasi Direksi & Keynote',
    description:
      'Ide strategis Anda kuat, tetapi sering terpotong atau tidak langsung disetujui saat dipaparkan di hadapan board dan investor.',
    focus: 'Struktur pesan tajam dan pembukaan yang mengunci perhatian.',
  },
  {
    number: '02',
    icon: UsersRound,
    title: 'Kepemimpinan & Town Hall',
    description:
      'Memimpin perubahan besar atau menyampaikan keputusan sulit kepada tim tanpa memicu kebingungan maupun resistensi.',
    focus: 'Arahan yang selaras agar tim bergerak searah.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Negosiasi & Pitching Bisnis',
    description:
      'Menghadapi klien besar, mitra strategis, atau diskusi anggaran ketika setiap kalimat menentukan nilai kesepakatan.',
    focus: 'Argumen terukur dan kendali emosi saat ditekan.',
  },
] as const

export function Audience() {
  return (
    <section
      id="layanan"
      className={styles.section}
      data-reveal-scope
      aria-labelledby="audience-title"
    >
      <div className="container">
        <header className={styles.header}>
          <h2
            id="audience-title"
            className={`section-title ${styles.title}`}
            data-reveal
          >
            Komunikasi yang Baik{' '}
            <span className={styles.titleAccent}>
              Bukan Sekadar Berbicara
            </span>
          </h2>
        </header>

        <ol className={styles.grid}>
          {NEEDS.map(({ number, icon: Icon, title, description, focus }) => (
            <li key={number} className={styles.card} data-reveal>
              <div className={styles.cardTop}>
                <span className={styles.iconBox}>
                  <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className={styles.number} aria-hidden="true">
                  {number}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.description}>{description}</p>
              <p className={styles.focus}>
                <span className={styles.focusLabel}>
                  Yang ingin Anda capai:
                </span>{' '}
                {focus}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
