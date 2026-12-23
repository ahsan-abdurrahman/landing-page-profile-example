import { Compass, Layers, RefreshCw } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import styles from './Approach.module.css'

type Stage = {
  number: string
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
}

const STAGES: Stage[] = [
  {
    number: '01',
    title: 'Audit & Diagnostik',
    subtitle: 'Minggu 1',
    description:
      'Membedah rekaman presentasi asli Anda untuk menemukan titik blind-spot suara, tempo, dan struktur pesan.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Simulasi Kasus Nyata',
    subtitle: 'Minggu 2–6',
    description:
      'Latihan 1:1 langsung menggunakan materi rapat direksi, keynote, atau pitching yang benar-benar akan Anda hadapi.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Eksekusi & Evaluasi',
    subtitle: 'Minggu 7–8',
    description:
      'Review langsung pasca-presentasi nyata untuk mengunci kebiasaan baru di bawah tekanan.',
    icon: RefreshCw,
  },
] as const

export function Approach() {
  return (
    <section
      id="pendekatan"
      className={styles.section}
      data-reveal-scope
      aria-labelledby="pendekatan-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2
            id="pendekatan-title"
            className={`section-title ${styles.title}`}
            data-reveal
          >
            Dirancang untuk Jadwal Padat dan Situasi Berisiko Tinggi
          </h2>
          <p className={`section-lead ${styles.lead}`} data-reveal>
            Setiap sesi dibangun dari materi nyata yang sedang Anda kerjakan,
            bukan ceramah satu arah, agar hasilnya langsung terasa di rapat
            berikutnya.
          </p>
          <div className={styles.actions} data-reveal>
            <ButtonLink href="#kontak" variant="primary" withArrow>
              Pesan Sesi Diagnosa Gratis
            </ButtonLink>
          </div>
        </div>

        <ol className={styles.stages} aria-label="Tahapan pendekatan coaching">
          {STAGES.map((stage) => {
            const Icon = stage.icon

            return (
              <li key={stage.title} className={styles.stage} data-reveal>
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
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
