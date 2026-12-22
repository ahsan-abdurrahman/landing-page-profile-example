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
    title: 'Public Speaking',
    description:
      'Membangun kepercayaan diri dan kemampuan menyampaikan gagasan di depan audiens.',
    focus: 'Tampil tenang, terstruktur, dan mudah diingat.',
  },
  {
    number: '02',
    icon: UsersRound,
    title: 'Leadership Influence',
    description:
      'Meningkatkan kemampuan memimpin, memengaruhi, dan membangun kepercayaan tim.',
    focus: 'Menyampaikan arah dan keputusan dengan jelas.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Business Communication',
    description:
      'Menyampaikan ide, melakukan negosiasi, dan membangun hubungan profesional.',
    focus: 'Membuka percakapan sulit dan menjaga hubungan baik.',
  },
]

export function Audience() {
  return (
    <section
      id="layanan"
      className={styles.section}
      aria-labelledby="audience-title"
    >
      <div className="container">
        <header className={styles.header}>
          <div className={styles.headingGroup}>
            <p className="eyebrow">Kebutuhan Anda</p>
            <h2
              id="audience-title"
              className={`section-title ${styles.title}`}
            >
              Komunikasi yang Baik{' '}
              <span className={styles.titleAccent}>
                Bukan Sekadar Berbicara.
              </span>
            </h2>
          </div>
          <p className={`section-lead ${styles.lead}`}>
            Tiga kebutuhan ini sering muncul saat keahlian sudah kuat, tetapi
            pesan belum tersampaikan dengan utuh.
          </p>
        </header>

        <ol className={styles.grid}>
          {NEEDS.map(({ number, icon: Icon, title, description, focus }) => (
            <li key={number} className={styles.card}>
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
