import { About } from './components/About'
import { Approach } from './components/Approach'
import { Audience } from './components/Audience'
import { FinalCTA } from './components/FinalCTA'
import { Hero } from './components/Hero'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SocialProof } from './components/SocialProof'
import styles from './LandingPage.module.css'

export function LandingPage() {
  return (
    <div className={styles.page} id="awal">
      <a className="skip-link" href="#konten">
        Lewati ke konten utama
      </a>
      <SiteHeader />
      <main id="konten" tabIndex={-1}>
        <Hero />
        <Audience />
        <Approach />
        <About />
        <SocialProof />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  )
}
