import { useState, useSyncExternalStore } from 'react'

/*
 * CSS decides what a theme looks like (see tokens.css), JS only flips the
 * data-theme attribute on <html> and remembers the choice.
 *   no attribute       → follow the OS (light-dark() does the rest)
 *   'light' / 'dark'   → forced by the user
 * The saved choice is applied before first paint by the script in index.html.
 */
const STORAGE_KEY = 'theme'
const QUERY = '(prefers-color-scheme: dark)'

const subscribeOs = (callback) => {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

export function useTheme() {
  // 'light' | 'dark' | undefined (undefined = follow the OS)
  const [choice, setChoice] = useState(
    () => document.documentElement.dataset.theme,
  )
  const osIsDark = useSyncExternalStore(
    subscribeOs,
    () => window.matchMedia(QUERY).matches,
  )
  const isDark = choice ? choice === 'dark' : osIsDark

  function toggle() {
    const next = isDark ? 'light' : 'dark'
    // Back to "follow the OS" when the new theme equals the OS theme
    const follow = (next === 'dark') === osIsDark

    if (follow) {
      delete document.documentElement.dataset.theme
    } else {
      document.documentElement.dataset.theme = next
    }
    try {
      if (follow) localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // no problem: the theme then only lasts for this session
    }
    setChoice(follow ? undefined : next)
  }

  return { isDark, toggle }
}
