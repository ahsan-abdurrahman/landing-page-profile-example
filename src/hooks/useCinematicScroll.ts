import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function prefersReducedMotion() {
  return window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false
}

function getHeaderOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    '--header-height',
  )
  const value = Number.parseFloat(raw)
  return Number.isFinite(value) ? value + 16 : 0
}

function getTargetY(destination: HTMLElement) {
  const top =
    destination.getBoundingClientRect().top + window.scrollY - getHeaderOffset()
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  return Math.min(Math.max(0, top), maxScroll)
}

function stripHashFromUrl() {
  if (!window.location.hash) return
  window.history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search,
  )
}

function resetScrollOnReload() {
  // Browsers restore the old scroll position on refresh; start at the hero instead.
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }
  if (window.scrollY !== 0) {
    window.scrollTo(0, 0)
  }
}

function setupAnchorScroll(getLenis: () => Lenis | null) {
  resetScrollOnReload()
  stripHashFromUrl()

  const handleClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    const target = event.target as Element | null
    const anchor = target?.closest?.(
      'a[href^="#"]',
    ) as HTMLAnchorElement | null
    if (!anchor) return

    const hash = anchor.getAttribute('href')
    if (!hash || hash === '#') return

    let destination: Element | null = null
    try {
      destination = document.querySelector(hash)
    } catch {
      return
    }
    if (!(destination instanceof HTMLElement)) return

    // Keep the address bar clean: never let the browser write the hash.
    event.preventDefault()
    stripHashFromUrl()

    if (anchor.classList.contains('skip-link')) {
      destination.focus({ preventScroll: true })
    }

    const targetY = getTargetY(destination)
    const distance = Math.abs(targetY - window.scrollY)
    const reduced = prefersReducedMotion()
    const lenis = getLenis()

    if (lenis && !reduced) {
      const duration = Math.min(1.6, Math.max(0.6, 0.45 + distance / 2400))
      lenis.scrollTo(targetY, {
        duration,
        easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      })
    } else {
      window.scrollTo({
        top: targetY,
        behavior: reduced ? 'auto' : 'smooth',
      })
    }
  }

  document.addEventListener('click', handleClick)
  return () => document.removeEventListener('click', handleClick)
}

export function useCinematicScroll() {
  const lenisRef = useRef<Lenis | null>(null)

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    return setupAnchorScroll(() => lenisRef.current)
  }, [])

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    if (typeof window.matchMedia !== 'function') return
    if (typeof ResizeObserver === 'undefined') return
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return

    const scope = document.getElementById('root') ?? document.body

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })
    lenisRef.current = lenis

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ScrollTrigger.update)

    let cancelled = false
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh()
    }
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => {})

    const ctx = gsap.context(() => {
      const hero = scope.querySelector<HTMLElement>('[data-hero]')

      if (hero) {
        const lines = hero.querySelectorAll<HTMLElement>('[data-hero-line]')
        const items = hero.querySelectorAll<HTMLElement>('[data-hero-item]')
        const media = hero.querySelector<HTMLElement>('[data-hero-media]')
        const parallaxMedia =
          hero.querySelector<HTMLElement>('[data-hero-parallax]')
        const copy = hero.querySelector<HTMLElement>('[data-hero-copy]')
        const rings = Array.from(
          hero.querySelectorAll<HTMLElement>('[data-hero-ring]'),
        )

        gsap.set(lines, { yPercent: 118 })
        gsap.set(items, { autoAlpha: 0, y: 28, filter: 'blur(8px)' })
        if (media) {
          gsap.set(media, { autoAlpha: 0, y: 40, scale: 0.965 })
        }
        gsap.set(rings, { autoAlpha: 0 })

        const intro = gsap.timeline({
          defaults: { ease: 'power4.out' },
        })

        intro
          .to(rings, { autoAlpha: 1, duration: 1.5, stagger: 0.1 }, 0)
          .to(
            lines,
            { yPercent: 0, duration: 1.15, stagger: 0.14 },
            0.08,
          )

        if (media) {
          intro.to(
            media,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 1.2,
              ease: 'power3.out',
            },
            0.16,
          )
        }

        intro.to(
          items,
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            stagger: 0.12,
          },
          0.4,
        )

        rings.forEach((ring, index) => {
          const distance = ring.dataset.heroRing === 'fast' ? 22 : 14
          gsap.to(ring, {
            x: index % 2 === 0 ? distance : -distance,
            duration: 14 + index * 6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        })

        const scrollTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })

        if (copy) {
          scrollTimeline.to(
            copy,
            { y: 64, autoAlpha: 0.25, ease: 'none' },
            0,
          )
        }
        if (parallaxMedia) {
          scrollTimeline.to(parallaxMedia, { y: -36, ease: 'none' }, 0)
        }
        rings.forEach((ring) => {
          const distance = ring.dataset.heroRing === 'fast' ? 150 : 84
          scrollTimeline.to(ring, { y: distance, ease: 'none' }, 0)
        })
      }

      scope
        .querySelectorAll<HTMLElement>('[data-reveal-scope]')
        .forEach((section) => {
          const targets = section.querySelectorAll<HTMLElement>(
            '[data-reveal]',
          )
          if (!targets.length) return

          gsap.fromTo(
            targets,
            { y: 36, autoAlpha: 0, filter: 'blur(6px)' },
            {
              y: 0,
              autoAlpha: 1,
              filter: 'blur(0px)',
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.09,
              clearProps: 'transform,filter',
              scrollTrigger: {
                trigger: section,
                start: 'top 82%',
                once: true,
              },
            },
          )
        })
    }, scope)

    ScrollTrigger.refresh()

    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
      lenisRef.current = null
      gsap.ticker.remove(tick)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      ctx.revert()
    }
  }, [])
}
