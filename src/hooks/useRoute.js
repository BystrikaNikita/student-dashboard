import { useEffect, useState } from 'react'
import { withViewTransition } from '../utils/viewTransition'

const toRoute = (url) => new URL(url).pathname.slice(1)

/**
 * Path routing with the Navigation API: links stay plain <a href="/calendar">.
 * Every page change goes through a view transition (if the browser supports it
 * and the user has not asked for reduced motion). Browsers without the API just
 * load the page the normal way.
 */
export function useRoute() {
  const [route, setRoute] = useState(() => toRoute(window.location.href))

  useEffect(() => {
    const handleNavigate = (e) => {
      // External links, in-page anchors (#colors) and reloads: browser default
      if (!e.canIntercept || e.hashChange || e.navigationType === 'reload')
        return

      e.intercept({
        scroll: 'manual',
        focusReset: 'manual',
        handler: () =>
          withViewTransition(() => {
            setRoute(toRoute(e.destination.url))
            window.scrollTo(0, 0)
          }),
      })
    }
    window.navigation?.addEventListener('navigate', handleNavigate)
    return () =>
      window.navigation?.removeEventListener('navigate', handleNavigate)
  }, [])

  return route
}
