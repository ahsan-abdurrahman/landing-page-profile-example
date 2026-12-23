import { About } from './components/About'
import { Approach } from './components/Approach'
import { Audience } from './components/Audience'
import { Clients } from './components/Clients'
import { CtaBanner } from './components/CtaBanner'
import { Faq } from './components/Faq'
import { FinalCTA } from './components/FinalCTA'
import { Hero } from './components/Hero'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SocialProof } from './components/SocialProof'
import { useCinematicScroll } from './hooks/useCinematicScroll'
import styles from './LandingPage.module.css'

export function LandingPage() {
  useCinematicScroll()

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
        <Clients />
        <About />
        <SocialProof />
        <Faq />
        <CtaBanner />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  )
}
