import Icon from './Icon'
import './IconButton.css'

/**
 * Icon button 3.3 — variant: 'primary' | 'soft'.
 * `label` is required: without visible text it is the name for screen readers.
 */
export default function IconButton({
  variant = 'primary',
  icon,
  label,
  ...rest
}) {
  return (
    <button
      type="button"
      className={`icon-button icon-button--${variant}`}
      aria-label={label}
      {...rest}
    >
      <Icon name={icon} size={20} />
    </button>
  )
}
