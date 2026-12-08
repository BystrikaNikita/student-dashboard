import { useId } from 'react'
import Icon from './Icon'
import './FloatingPanel.css'
import './ProfileMenu.css'

/**
 * Profile menu: avatar button + panel (native popover, see FloatingPanel.css).
 */
export default function ProfileMenu({ user, onLogout }) {
  const id = useId()
  const initial = user.name.charAt(0)

  return (
    <div className="profile">
      <button
        type="button"
        className="profile__button type-body-strong"
        popoverTarget={id}
        aria-label={`Profielmenu van ${user.name}`}
      >
        <span className="profile__initial">{initial}</span>
        <span className="profile__label">Profiel</span>
      </button>

      <div
        id={id}
        popover="auto"
        role="dialog"
        className="floating-panel profile__panel"
        aria-label="Profielmenu"
      >
        <div className="profile__user">
          <span className="profile__avatar type-h2" aria-hidden="true">
            {initial}
          </span>
          <p className="type-body-strong">{user.name}</p>
          <p className="type-small profile__program">{user.program}</p>
        </div>
        <hr />

        <ul className="profile__group">
          <li>
            <button
              type="button"
              className="profile__item type-body-medium"
              popoverTarget="no-page"
            >
              <Icon name="profile" size={20} />
              Profiel
            </button>
          </li>
          <li>
            <a className="profile__item type-body-medium" href="/modules">
              <Icon name="modules" size={20} />
              Mijn studieplan
            </a>
          </li>
        </ul>
        <hr />

        <div className="profile__group">
          <button
            type="button"
            className="profile__item type-body-medium"
            popoverTarget="no-page"
          >
            Instellingen
          </button>
          <button
            type="button"
            className="profile__item type-body-medium"
            popoverTarget="no-page"
          >
            Hulp
          </button>
        </div>
        <hr />

        <div className="profile__group">
          <button
            type="button"
            className="profile__item profile__item--danger type-body-medium"
            onClick={onLogout}
          >
            Uitloggen
          </button>
        </div>
      </div>
    </div>
  )
}
