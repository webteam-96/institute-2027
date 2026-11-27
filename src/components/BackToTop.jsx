import { useEffect, useState } from 'react'

/**
 * A round "back to top" button, bottom-right, shown once the page has been
 * scrolled past one screen. The homepage scrolls through Lenis, so it asks
 * Lenis to scroll there; every other page uses the browser's own smooth scroll.
 */
export default function BackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (window.lenis) window.lenis.scrollTo(0, { immediate: reduce })
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={'back-to-top' + (shown ? ' is-shown' : '')}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      onClick={toTop}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  )
}
