import { useEffect, useState } from 'react'
import Icon from './Icon'
import './Sidebar.css'

const STORAGE_KEY = 'sidebar-collapsed'

/**
 * Sidebar 2.0 — expanded (14.5rem) or collapsed (4.75rem). The edge button only
 * appears on hover or focus of the right edge. Active page: aria-current.
 * Collapsed or expanded is remembered in localStorage.
 */
export default function Sidebar({ items, active, onNavigate }) {
  const [isCollapsed, setIsCollapsed] = useState(
    () => localStorage.getItem(STORAGE_KEY) === 'true',
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, isCollapsed)
  }, [isCollapsed])

  return (
    <aside className="sidebar" data-collapsed={isCollapsed}>
      <a className="sidebar__logo" href="/overview" aria-label="Studieplan">
        <span className="sidebar__brand type-h2" aria-hidden="true">
          S
        </span>
        <span className="sidebar__name type-h2">Studieplan</span>
      </a>

      <nav aria-label="Hoofdmenu">
        <ul className="sidebar__list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                className="sidebar__item type-body-medium"
                href={`/${item.id}`}
                aria-current={item.id === active ? 'page' : undefined}
                title={isCollapsed ? item.label : undefined}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate(item.id)
                  }
                }}
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="sidebar__edge"
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? 'Zijbalk uitklappen' : 'Zijbalk inklappen'}
        onClick={() => setIsCollapsed((v) => !v)}
      >
        <span className="sidebar__edge-button">
          <Icon name="chevron-right" size={16} />
        </span>
      </button>
    </aside>
  )
}
