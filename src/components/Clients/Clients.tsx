import logoArunika from '../../assets/logos/logo-arunika.svg'
import logoBumantara from '../../assets/logos/logo-bumantara.svg'
import logoCakrawala from '../../assets/logos/logo-cakrawala.svg'
import logoKirana from '../../assets/logos/logo-kirana.svg'
import logoLokavera from '../../assets/logos/logo-lokavera.svg'
import logoNawasena from '../../assets/logos/logo-nawasena.svg'
import logoPrasetya from '../../assets/logos/logo-prasetya.svg'
import logoSamudra from '../../assets/logos/logo-samudra.svg'
import logoWirakarya from '../../assets/logos/logo-wirakarya.svg'
import styles from './Clients.module.css'

type ClientLogo = {
  name: string
  src: string
  width: number
  height: number
  mark?: boolean
}

const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Logo klien Arunika', src: logoArunika, width: 169, height: 40 },
  { name: 'Logo klien Bumantara', src: logoBumantara, width: 233, height: 40 },
  { name: 'Logo klien Cakrawala', src: logoCakrawala, width: 219, height: 40 },
  { name: 'Logo klien Kirana', src: logoKirana, width: 80, height: 80, mark: true },
  { name: 'Logo klien Lokavera', src: logoLokavera, width: 84, height: 40 },
  { name: 'Logo klien Nawasena', src: logoNawasena, width: 171, height: 32 },
  { name: 'Logo klien Prasetya', src: logoPrasetya, width: 160, height: 30 },
  { name: 'Logo klien Samudra', src: logoSamudra, width: 175, height: 40 },
  { name: 'Logo klien Wirakarya', src: logoWirakarya, width: 163, height: 42 },
]

export function Clients() {
  return (
    <section
      id="klien"
      className={styles.section}
      data-reveal-scope
      aria-labelledby="klien-title"
    >
      <div className={`container ${styles.inner}`}>
        <h2
          id="klien-title"
          className={`section-title ${styles.title}`}
          data-reveal
        >
          Klien yang Telah{' '}
          <span className={styles.titleAccent}>Bekerja Sama</span>
        </h2>

        <ul className={styles.logoGrid} aria-label="Logo klien">
          {CLIENT_LOGOS.map((logo) => (
            <li
              key={logo.name}
              className={`${styles.logoItem} ${logo.mark ? styles.logoItemMark : ''}`}
              data-reveal
            >
              <img
                className={styles.logoImage}
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
