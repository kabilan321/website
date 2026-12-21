/** id of the savings calculator section on the home page. */
export const SAVINGS_SECTION_ID = 'savings-calculator'

/** Smooth-scroll to the savings calculator on this page (the home page). */
export const scrollToSavings = () => {
  const section = document.getElementById(SAVINGS_SECTION_ID)
  if (!section) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  section.focus({ preventScroll: true })
}
