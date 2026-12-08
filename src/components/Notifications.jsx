import { useId, useState } from 'react'
import Icon from './Icon'
import './FloatingPanel.css'
import './Notifications.css'

/**
 * Notifications: bell button + panel. The panel is a native popover
 * (popovertarget): closing via the button, click outside or esc works without JS.
 * Clicking a notification (or "Alles gelezen") marks it as read.
 */
export default function Notifications({ items: initialItems }) {
  const id = useId()
  const [items, setItems] = useState(initialItems)
  const unreadCount = items.filter((m) => !m.isRead).length

  const markRead = (target) =>
    setItems((list) =>
      list.map((m) =>
        target === 'all' || m.id === target ? { ...m, isRead: true } : m,
      ),
    )

  return (
    <div className="notifications">
      <button
        type="button"
        className="notifications__button"
        popoverTarget={id}
        aria-label={
          unreadCount ? `Meldingen, ${unreadCount} nieuw` : 'Meldingen'
        }
      >
        <Icon name="bell" size={20} />
        {unreadCount > 0 && (
          <span className="notifications__dot" aria-hidden="true" />
        )}
      </button>

      <div
        id={id}
        popover="auto"
        role="dialog"
        className="floating-panel notifications__panel"
        aria-label="Meldingen"
      >
        <div className="notifications__header">
          <h2 className="type-h2">Meldingen</h2>
          {unreadCount > 0 && (
            <p className="notifications__count type-small-medium">
              {unreadCount} nieuw
            </p>
          )}
          <button
            type="button"
            className="notifications__mark-all type-small-medium"
            disabled={unreadCount === 0}
            onClick={() => markRead('all')}
          >
            Alles gelezen
          </button>
        </div>
        <hr />

        <ul>
          {items.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                className="notification"
                data-read={m.isRead}
                onClick={() => markRead(m.id)}
              >
                <span
                  className={`notification__icon notification__icon--${m.kind}`}
                >
                  <Icon name={m.icon} size={20} />
                </span>
                <span className="notification__text">
                  <span className="notification__title type-body-medium">
                    {m.text}
                  </span>
                  <span className="notification__time type-small">
                    {m.time}
                  </span>
                </span>
                {!m.isRead && (
                  <>
                    <span className="notification__dot" aria-hidden="true" />
                    <span className="visually-hidden">Nieuw</span>
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>

        <hr />
        <button
          type="button"
          className="notifications__footer type-small-medium"
          popoverTarget="no-page"
        >
          Alle meldingen bekijken
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  )
}
