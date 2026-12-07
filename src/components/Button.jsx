import Icon from './Icon'
import './Button.css'

/**
 * Button 3.3 — variant: 'primary' | 'secondary'.
 */
export default function Button({
  variant = 'primary',
  icon,
  children,
  className = '',
  ...rest
}) {
  return (
    <button
      type="button"
      className={`button button--${variant} ${className}`.trim()}
      {...rest}
    >
      {icon && <Icon name={icon} size={16} />}
      <span className="type-body-strong">{children}</span>
    </button>
  )
}
