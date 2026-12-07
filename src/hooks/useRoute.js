import { useEffect, useState } from 'react'
import { withViewTransition } from '../utils/viewTransition'

const read = () => window.location.hash.replace(/^#\/?/, '')

/**
 * Hash routing. Every page change goes through a view transition (if the browser
 * supports it and the user has not asked for reduced motion).
 */
export function useRoute() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const handleHashChange = () => {
      // In-page anchors (#colors) are not routes: let the browser scroll.
      if (window.location.hash && !window.location.hash.startsWith('#/')) return
      withViewTransition(() => {
        setRoute(read())
        window.scrollTo(0, 0)
      })
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
