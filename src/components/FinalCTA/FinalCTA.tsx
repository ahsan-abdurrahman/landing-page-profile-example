import { useState, type FormEvent } from 'react'
import styles from './FinalCTA.module.css'

export function FinalCTA() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!event.currentTarget.checkValidity()) {
      setStatus('Isi nama dan email dengan format yang benar.')
      return
    }

    setStatus(
      'Ini hanya demo. Data belum dikirim. Hubungkan formulir ke email atau CRM sebelum halaman dipublikasikan.',
    )
  }

  return (
    <section className={styles.section} aria-labelledby="cta-heading" id="kontak">
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Mulai percakapan</p>
          <h2 id="cta-heading" className={styles.heading}>
            Mari bahas panggung yang ingin Anda tuju.
          </h2>
          <p className={styles.description}>
            Ceritakan bidang keahlian dan jenis acara yang ingin Anda isi. Kita
            gunakan sesi awal untuk melihat kebutuhan konsultasi Anda.
          </p>
          <p className={styles.note}>
            Ganti nama, layanan, dan kanal kontak demo ini dengan informasi yang benar sebelum tayang.
          </p>
        </div>
        <form
          className={styles.form}
          aria-label="Form konsultasi"
          noValidate
          onSubmit={handleSubmit}
        >
          <label className={styles.field}>
            <span>Nama</span>
            <input autoComplete="name" name="name" required />
          </label>
          <label className={styles.field}>
            <span>Email</span>
            <input autoComplete="email" name="email" type="email" required />
          </label>
          <label className={styles.field}>
            <span>Topik yang ingin dibahas <span className={styles.optional}>(opsional)</span></span>
            <textarea name="topic" rows={3} />
          </label>
          <button className={styles.submit} type="submit">
            Kirim permintaan konsultasi
          </button>
          <p className={styles.demoNote}>
            Form demo ini belum mengirim atau menyimpan data.
          </p>
          <p className={styles.status} role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </section>
  )
}
