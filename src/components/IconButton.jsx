import Icon from './Icon'
import './IconButton.css'

/**
 * Icon button 3.3 — variant: 'primary' | 'soft'.
 * `label` is required: without visible text it is the name for screen readers.
 * With `href` it is a link (going somewhere), without it a button (doing
 * something).
 */
export default function IconButton({
  variant = 'primary',
  icon,
  label,
  href,
  ...rest
}) {
  const Element = href ? 'a' : 'button'
  return (
    <Element
      type={href ? undefined : 'button'}
      href={href}
      className={`icon-button icon-button--${variant}`}
      aria-label={label}
      {...rest}
    >
      <Icon name={icon} size={20} />
    </Element>
  )
}
