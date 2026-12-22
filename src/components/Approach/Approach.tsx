import { Compass, Info, Layers, RefreshCw } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import styles from './Approach.module.css'

type Stage = {
  number: string
  title: string
  subtitle: string
  description: string
  detail: string
  icon: LucideIcon
}

const STAGES: Stage[] = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'Memahami',
    description:
      'Memahami kebutuhan, tantangan, dan tujuan komunikasi individu.',
    detail:
      'Percakapan awal memetakan situasi nyata, audiens, dan hasil yang Anda inginkan.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Develop',
    subtitle: 'Mengembangkan',
    description:
      'Mengembangkan kemampuan komunikasi berdasarkan kebutuhan nyata.',
    detail:
      'Latihan dirancang sesuai peran, gaya bicara, dan tantangan yang sedang dihadapi.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Apply',
    subtitle: 'Menerapkan',
    description:
      'Menerapkan kemampuan melalui praktik dan evaluasi.',
    detail:
      'Anda mencoba, menerima umpan balik, lalu memperbaiki cara penyampaian sampai terasa alami.',
    icon: RefreshCw,
  },
]

export function Approach() {
  return (
    <section
      id="pendekatan"
      className={styles.section}
      aria-labelledby="pendekatan-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <p className="eyebrow">Pendekatan</p>
          <h2 id="pendekatan-title" className={`section-title ${styles.title}`}>
            Setiap Pemimpin Memiliki Tantangan Komunikasi yang Berbeda.
          </h2>
          <p className={`section-lead ${styles.lead}`}>
            Karena itu, coaching tidak dimulai dari modul yang sama untuk semua
            orang. Kita mulai dari kebutuhan Anda, lalu membangun latihan yang
            relevan.
          </p>
          <p className={styles.note}>
            <Info
              className={styles.noteIcon}
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              Tahapan ini adalah rancangan konten awal dan perlu dikonfirmasi
              dengan pemilik layanan.
            </span>
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#kontak" variant="primary" withArrow>
              Diskusikan kebutuhan Anda
            </ButtonLink>
          </div>
        </div>

        <ol className={styles.stages} aria-label="Tahapan pendekatan coaching">
          {STAGES.map((stage) => {
            const Icon = stage.icon

            return (
              <li key={stage.title} className={styles.stage}>
                <span className={styles.number} aria-hidden="true">
                  {stage.number}
                </span>
                <div className={styles.stageBody}>
                  <div className={styles.stageHeader}>
                    <div className={styles.stageHeading}>
                      <h3 className={styles.stageTitle}>{stage.title}</h3>
                      <span className={styles.stageSubtitle}>
                        {stage.subtitle}
                      </span>
                    </div>
                    <span className={styles.stageIcon} aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                  </div>
                  <p className={styles.stageDescription}>{stage.description}</p>
                  <p className={styles.stageDetail}>{stage.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
