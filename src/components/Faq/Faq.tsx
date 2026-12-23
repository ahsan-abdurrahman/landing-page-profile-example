import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import styles from './Faq.module.css'

type FaqItem = {
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apa itu Sesi Diagnosa Gratis?',
    answer:
      'Sesi 20 menit via Zoom untuk membicarakan tantangan komunikasi yang sedang Anda hadapi. Sesi ini rahasia dan tanpa komitmen untuk melanjutkan.',
  },
  {
    question: 'Siapa yang cocok mengikuti pendampingan?',
    answer:
      'Pemimpin, profesional, dan calon pembicara yang ingin menyampaikan gagasan dengan jelas, membangun kepercayaan, dan meninggalkan kesan.',
  },
  {
    question: 'Bagaimana format sesinya?',
    answer:
      'Sesi 1:1 privat, online atau tatap muka di Jakarta. Tersedia juga in-house executive workshop untuk tim dengan kasus internal perusahaan.',
  },
  {
    question: 'Apakah materi latihan bisa disesuaikan?',
    answer:
      'Bisa. Latihan dirancang dari materi nyata yang akan Anda hadapi, seperti rapat direksi, keynote, pitching bisnis, atau town hall.',
  },
  {
    question: 'Apakah isi sesi bersifat rahasia?',
    answer:
      'Ya. Materi dan isi percakapan hanya dipakai untuk kepentingan latihan Anda, tidak dibagikan ke pihak lain.',
  },
  {
    question: 'Kapan saya akan mendapat balasan?',
    answer:
      'Balasan dikirim maksimal 1×24 jam melalui email atau WhatsApp yang Anda cantumkan di formulir konsultasi.',
  },
  {
    question: 'Bagaimana cara memulai?',
    answer:
      'Isi formulir konsultasi di bagian kontak dan pilih topik yang paling dekat dengan kebutuhan Anda. Anda juga bisa langsung menghubungi email atau WhatsApp yang tertera di halaman ini.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className={styles.root}
      data-reveal-scope
      aria-labelledby="faq-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2
            id="faq-title"
            className={`section-title ${styles.title}`}
            data-reveal
          >
            Masih Ada yang Ingin Anda Pastikan?
          </h2>
        </div>

        <ul className={styles.list} data-reveal>
          {FAQ_ITEMS.map((item, index) => {
            const open = openIndex === index
            const triggerId = `faq-trigger-${index}`
            const panelId = `faq-panel-${index}`

            return (
              <li key={item.question} className={styles.item}>
                <h3 className={styles.question}>
                  <button
                    id={triggerId}
                    type="button"
                    className={`${styles.trigger} ${
                      open ? styles.triggerOpen : ''
                    }`}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`${styles.icon} ${
                        open ? styles.iconOpen : ''
                      }`}
                      size={20}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {open ? (
                  <div
                    id={panelId}
                    className={styles.panel}
                    role="region"
                    aria-labelledby={triggerId}
                  >
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
