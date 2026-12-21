'use client'

import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'

/** Space left for the sticky header when gliding to an anchor such as /#savings-calculator. */
const HEADER_OFFSET = -88

/**
 * Smooth "inertia" scrolling for mouse wheels on desktop.
 * Touch scrolling stays native, and people who ask for reduced motion get normal scrolling.
 * Dialogs (cart, chat, login, forms) and inner scroll areas keep their own native scroll.
 */
export const SmoothScroll = () => {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: { offset: HEADER_OFFSET },
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      prevent: (node) => node.closest('[role="dialog"], [data-lenis-prevent]') !== null,
    })

    // Pause while a popup locks the page (body overflow hidden or a scroll-lock attribute).
    const body = document.body
    const sync = () => {
      const locked =
        body.hasAttribute('data-scroll-locked') || getComputedStyle(body).overflow === 'hidden'
      if (locked) lenis.stop()
      else lenis.start()
    }
    const observer = new MutationObserver(sync)
    observer.observe(body, {
      attributes: true,
      attributeFilter: ['style', 'class', 'data-scroll-locked'],
    })
    sync()

    return () => {
      observer.disconnect()
      lenis.destroy()
    }
  }, [])

  return null
}
