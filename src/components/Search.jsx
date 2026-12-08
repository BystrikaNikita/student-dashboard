import { useEffect, useId, useMemo, useRef, useState } from 'react'
import Icon from './Icon'
import IconButton from './IconButton'
import ModuleCard from './ModuleCard'
import './Search.css'

const GROUPS = [
  { kind: 'module', title: 'Modules' },
  { kind: 'task', title: 'Taken' },
  { kind: 'lesson', title: 'Lessen' },
]

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.userAgent)

/**
 * Makes the part of the title that matches the query bold.
 */
function Highlighted({ text, query }) {
  const i = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (i === -1) return text
  return (
    <>
      {text.slice(0, i)}
      <strong>{text.slice(i, i + query.length)}</strong>
      {text.slice(i + query.length)}
    </>
  )
}

/**
 * Search field + search dialog (command palette).
 * Native <dialog>: the button opens it with commandfor/command (no onClick),
 * esc and clicking outside close it. ⌘K / Ctrl+K opens it too.
 * Empty = suggestions, typing = grouped results (arrow keys + enter).
 */
export default function Search({ index, recent, quickLinks, modules }) {
  const dialogId = useId()
  const listId = useId()
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  // Links and buttons of the suggestions in reading order, for the arrow keys.
  const suggestionRefs = useRef([])
  const suggestionRef = (position) => (el) => {
    suggestionRefs.current[position] = el
    return () => {
      suggestionRefs.current[position] = null
    }
  }
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const q = query.trim()
  const results = useMemo(() => {
    if (!q) return []
    const l = q.toLowerCase()
    return index.filter((r) => r.title.toLowerCase().includes(l))
  }, [index, q])

  // ⌘K / Ctrl+K opens the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        dialogRef.current?.showModal()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const close = () => dialogRef.current?.close()

  const choose = (item) => {
    close()
    window.location.assign(item.href)
  }

  // Enter in the input opens the highlighted result.
  const onInputKey = (e) => {
    if (e.key === 'Enter' && results[active]) {
      e.preventDefault()
      choose(results[active])
    }
  }

  // Arrow keys work anywhere in the dialog. With a query they move the
  // highlight; without one they move focus through the suggestions.
  const onDialogKey = (e) => {
    // Typing while a suggestion has focus continues in the input.
    const isTyping =
      (e.key.length === 1 && e.key !== ' ') || e.key === 'Backspace'
    if (isTyping && !e.metaKey && !e.ctrlKey) inputRef.current.focus()

    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const step = e.key === 'ArrowDown' ? 1 : -1

    if (q) {
      inputRef.current.focus()
      if (results.length) {
        setActive((a) => (a + step + results.length) % results.length)
      }
      return
    }

    const items = suggestionRefs.current.filter(Boolean)
    const next = items.indexOf(document.activeElement) + step
    if (next < 0) inputRef.current.focus()
    else items[Math.min(next, items.length - 1)]?.focus()
  }

  const optionId = (r) => `${listId}-${r.id}`

  return (
    <>
      <button
        type="button"
        className="search-field"
        commandfor={dialogId}
        command="show-modal"
      >
        <Icon name="search" size={20} />
        <span className="search-field__text type-body">
          Zoek module of taak
        </span>
        <kbd className="key type-small-medium">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="search-dialog"
        aria-label="Zoeken"
        closedby="any"
        onClose={() => {
          setQuery('')
          setActive(0)
        }}
        onKeyDown={onDialogKey}
        onClick={(e) => {
          // Fallback for browsers without closedby: click on the backdrop.
          if (e.target === e.currentTarget) close()
        }}
      >
        <div className="search-dialog__input">
          <Icon name="search" size={20} />
          <input
            ref={inputRef}
            className="type-h2"
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-activedescendant={
              results[active] ? optionId(results[active]) : undefined
            }
            aria-label="Zoek een module, taak of les"
            placeholder="Zoek een module, taak of les…"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKey}
          />
          <kbd className="key type-small-medium">esc</kbd>
          <IconButton
            variant="soft"
            icon="close"
            label="Zoeken sluiten"
            commandfor={dialogId}
            command="close"
          />
        </div>

        <div className="search-dialog__content">
          {q ? (
            <div id={listId} role="listbox" aria-label="Resultaten">
              {results.length === 0 && (
                <p className="search-dialog__empty type-body">
                  Geen resultaten voor “{q}”.
                </p>
              )}
              {GROUPS.map((g) => {
                const items = results.filter((r) => r.kind === g.kind)
                if (!items.length) return null
                return (
                  <div role="group" aria-label={g.title} key={g.kind}>
                    <p
                      className="search-dialog__label type-label"
                      aria-hidden="true"
                    >
                      {g.title}
                    </p>
                    {items.map((r) => {
                      const isActive = results[active]?.id === r.id
                      return (
                        <div
                          key={r.id}
                          id={optionId(r)}
                          role="option"
                          aria-selected={isActive}
                          className="result"
                          onClick={() => choose(r)}
                          onMouseMove={() => setActive(results.indexOf(r))}
                        >
                          <span
                            className={`result__icon${isActive ? ' result__icon--active' : ''}`}
                          >
                            <Icon name={r.icon} size={20} />
                          </span>
                          <span className="result__text">
                            <span className="type-body-medium">
                              <Highlighted text={r.title} query={q} />
                            </span>
                            <span className="type-small result__sub">
                              {r.sub}
                            </span>
                          </span>
                          {r.meta && (
                            <span
                              className={`type-small-medium result__meta result__meta--${r.metaTone ?? 'neutral'}`}
                            >
                              {r.meta}
                            </span>
                          )}
                          {isActive && (
                            <kbd
                              className="key type-small-medium"
                              aria-hidden="true"
                            >
                              ↵
                            </kbd>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="suggestions">
              <section aria-labelledby={`${listId}-recent`}>
                <h2
                  className="type-label search-dialog__label"
                  id={`${listId}-recent`}
                >
                  Recent gezocht
                </h2>
                <ul className="chips">
                  {recent.map((r, i) => (
                    <li key={r}>
                      <button
                        ref={suggestionRef(i)}
                        type="button"
                        className="chip type-body-medium"
                        onClick={() => {
                          setQuery(r)
                          setActive(0)
                          // The chip disappears, so focus goes back to the input.
                          inputRef.current.focus()
                        }}
                      >
                        <Icon name="clock" size={16} />
                        {r}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby={`${listId}-quick`}>
                <h2
                  className="type-label search-dialog__label"
                  id={`${listId}-quick`}
                >
                  Snel naar
                </h2>
                <ul className="tiles">
                  {quickLinks.map((t, i) => (
                    <li key={t.id}>
                      <a
                        ref={suggestionRef(recent.length + i)}
                        className="tile"
                        href={t.href}
                        onClick={close}
                      >
                        <span className={`tile__icon tile__icon--${t.tone}`}>
                          <Icon name={t.icon} size={20} />
                        </span>
                        <span className="tile__text">
                          <span className="type-body-strong">{t.title}</span>
                          <span className="type-small tile__sub">{t.sub}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby={`${listId}-modules`}>
                <h2
                  className="type-label search-dialog__label"
                  id={`${listId}-modules`}
                >
                  Mijn modules
                </h2>
                {/* Same card as on the overview; following its link closes. */}
                <ul className="search-modules">
                  {modules.map((m, i) => (
                    <li key={m.module}>
                      <ModuleCard
                        {...m}
                        compact
                        linkProps={{
                          ref: suggestionRef(
                            recent.length + quickLinks.length + i,
                          ),
                          onClick: close,
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}
        </div>

        <div className="search-dialog__footer type-small">
          <span>
            <kbd className="key type-small-medium">↑</kbd>{' '}
            <kbd className="key type-small-medium">↓</kbd> navigeren
          </span>
          <span>
            <kbd className="key type-small-medium">↵</kbd> openen
          </span>
          <span>
            <kbd className="key type-small-medium">esc</kbd> sluiten
          </span>
          <span className="search-dialog__hint">
            Zoekt in modules, taken en lessen
          </span>
        </div>

        <p className="visually-hidden" aria-live="polite">
          {q ? `${results.length} resultaten` : ''}
        </p>
      </dialog>
    </>
  )
}
