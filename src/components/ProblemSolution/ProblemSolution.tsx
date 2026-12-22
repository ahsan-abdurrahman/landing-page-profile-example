import styles from './ProblemSolution.module.css'

const challenges = [
  'Topik Anda masih terlalu luas untuk dijelaskan dalam satu kalimat.',
  'Materi keahlian belum tersusun menjadi sesi yang mudah diikuti.',
  'Profil pembicara belum menunjukkan alasan penyelenggara perlu mengundang Anda.',
]

const sessionFocus = [
  'Memilih audiens dan sudut pandang yang paling relevan.',
  'Menyusun alur materi dari pembuka sampai pesan utama.',
  'Menyiapkan profil singkat untuk dikirim ke penyelenggara acara.',
]

export function ProblemSolution() {
  return (
    <section className={styles.section} aria-labelledby="challenge-heading">
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Titik awal</p>
          <h2 id="challenge-heading" className={styles.heading}>
            Keahlian Anda sudah ada. Cara membawanya ke panggung bisa dirapikan.
          </h2>
        </div>
        <div className={styles.columns}>
          <div className={styles.column}>
            <h3 className={styles.subheading}>Hal yang sering perlu dibereskan</h3>
            <ul className={styles.list}>
              {challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.column}>
            <h3 className={styles.subheading}>Fokus sesi konsultasi</h3>
            <ul className={styles.list}>
              {sessionFocus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.note}>
              Contoh ruang lingkup. Sesuaikan dengan layanan yang benar-benar Anda tawarkan.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
