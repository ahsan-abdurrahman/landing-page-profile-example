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
    title: 'Audit & Diagnostik',
    subtitle: 'Minggu 1',
    description:
      'Membedah rekaman presentasi asli Anda untuk menemukan titik blind-spot suara, tempo, dan struktur pesan.',
    detail:
      'Berbeda dari kursus umum yang hanya memberi teori, Anda langsung menerima peta kekuatan dan 3 perbaikan prioritas.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Simulasi Kasus Nyata',
    subtitle: 'Minggu 2–6',
    description:
      'Latihan 1:1 langsung menggunakan materi rapat direksi, keynote, atau pitching yang benar-benar akan Anda hadapi.',
    detail:
      'Setiap sesi mencakup simulasi tanya-jawab sulit, penajaman alur argumen, dan kontrol bahasa tubuh yang terasa alami.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Eksekusi & Evaluasi',
    subtitle: 'Minggu 7–8',
    description:
      'Review langsung pasca-presentasi nyata untuk mengunci kebiasaan baru di bawah tekanan.',
    detail:
      'Anda mendapatkan panduan ringkas yang bisa dipakai ulang setiap kali menghadapi panggung atau keputusan besar berikutnya.',
    icon: RefreshCw,
  },
] as const

export function Approach() {
  return (
    <section
      id="pendekatan"
      className={styles.section}
      aria-labelledby="pendekatan-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="pendekatan-title" className={`section-title ${styles.title}`}>
            Dirancang untuk Jadwal Padat dan Situasi Berisiko Tinggi.
          </h2>
          <p className={`section-lead ${styles.lead}`}>
            Setiap sesi dibangun dari materi nyata yang sedang Anda kerjakan,
            bukan ceramah satu arah, agar hasilnya langsung terasa di rapat
            berikutnya.
          </p>
          <p className={styles.note}>
            <Info
              className={styles.noteIcon}
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>
              Tersedia dalam format 1:1 Privat (Online/Jakarta) dan In-House
              Executive Workshop. Kami menjaga kerahasiaan seluruh materi klien.
            </span>
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#kontak" variant="primary" withArrow>
              Pesan Sesi Diagnosa Gratis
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
