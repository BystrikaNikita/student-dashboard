import { useTheme } from '../hooks/useTheme'
import Icon from './Icon'
import './ThemeToggle.css'

/**
 * Theme button. By default the theme follows the OS (light-dark() in tokens.css).
 * Clicking sets `data-theme` on <html> (see useTheme). tokens.css turns that
 * into `color-scheme`, which switches all light-dark() tokens at once.
 */
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme()

  return (
    <button
      type="button"
      className="theme-button"
      aria-pressed={isDark}
      aria-label="Donkere modus"
      onClick={toggle}
    >
      {/* key: the icon is remounted, so the animation plays on every switch */}
      <span className="theme-button__icon" key={isDark}>
        <Icon name={isDark ? 'sun' : 'moon'} size={18} />
      </span>
    </button>
  )
}
