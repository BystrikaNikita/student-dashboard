import { flushSync } from 'react-dom'

/**
 * Runs a state update inside a view transition, if the browser supports it and
 * the user has not asked for reduced motion. scope 'local' keeps the page itself
 * still, so only elements with their own view-transition-name animate.
 */
export function withViewTransition(update, scope = 'page') {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduced) return update()
  document.documentElement.dataset.transition = scope
  const transition = document.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => {
    delete document.documentElement.dataset.transition
  })
}
