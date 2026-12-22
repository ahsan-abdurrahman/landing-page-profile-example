import styles from './Benefits.module.css'

const focusAreas = [
  {
    number: '01',
    title: 'Sudut pandang',
    description:
      'Tentukan gagasan yang ingin audiens ingat dan siapa yang paling perlu mendengarnya.',
  },
  {
    number: '02',
    title: 'Alur materi',
    description:
      'Susun pengalaman dan pengetahuan Anda menjadi sesi yang punya pembuka, arah, dan pesan utama.',
  },
  {
    number: '03',
    title: 'Profil pembicara',
    description:
      'Siapkan deskripsi topik dan bio singkat untuk kebutuhan pengajuan ke penyelenggara.',
  },
]

export function Benefits() {
  return (
    <section className={styles.section} aria-labelledby="benefits-heading" id="pendekatan">
      <div className={styles.container}>
        <div className={styles.headingBlock}>
          <p className={styles.eyebrow}>Ruang kerja</p>
          <h2 id="benefits-heading" className={styles.heading}>
            Dari keahlian ke materi yang siap dibawa ke acara.
          </h2>
        </div>
        <ol className={styles.list}>
          {focusAreas.map((area) => (
            <li className={styles.item} key={area.number}>
              <span className={styles.number}>{area.number}</span>
              <div>
                <h3 className={styles.title}>{area.title}</h3>
                <p className={styles.description}>{area.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.note}>
          Contoh layanan untuk demo portofolio. Ganti dengan proses dan hasil kerja Anda yang sebenarnya.
        </p>
      </div>
    </section>
  )
}
