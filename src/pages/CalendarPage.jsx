import { useId, useRef, useState } from 'react'
import Button from '../components/Button'
import Icon from '../components/Icon'
import IconButton from '../components/IconButton'
import WeekGrid from '../components/WeekGrid'
import {
  baseWeek,
  deadlines,
  now,
  timetable,
  weekNumbers,
} from '../data/calendar'
import { today } from '../data/dashboard'
import { formatHours } from '../utils/format'
import { toSlot } from '../utils/time'
import { withViewTransition } from '../utils/viewTransition'
import './CalendarPage.css'

const DAY_LABELS = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']
const DURATIONS = [1, 1.5, 2, 2.5, 3]
const pad = (n) => String(n).padStart(2, '0')
const toIso = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

function daysOfWeek(number) {
  const [y, m, d] = baseWeek.monday.split('-').map(Number)
  const offset = (number - baseWeek.number) * 7
  return DAY_LABELS.map((label, i) => {
    const date = new Date(y, m - 1, d + offset + i)
    return { label, index: i, number: date.getDate(), date: toIso(date) }
  })
}

const addHours = (time, hours) => {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + hours * 60
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

export default function CalendarPage({
  blocks,
  onAddBlock,
  onRemoveBlock,
  unplanned,
  setUnplanned,
}) {
  const id = useId()
  const dialogRef = useRef(null)
  const ownTaskRef = useRef(null)
  const [week, setWeek] = useState(baseWeek.number)
  const [view, setView] = useState('week')
  const [draft, setDraft] = useState({ title: '', taskId: null })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [removed, setRemoved] = useState(null)
  const [focusId, setFocusId] = useState(null)

  // After "undo", put keyboard focus back on the restored item (once).
  const restoreFocus = (itemId) =>
    itemId === focusId
      ? (el) => {
          el?.focus()
          setFocusId(null)
        }
      : undefined

  const eventsOn = (day) => [
    ...timetable
      .filter((l) => l.day === day.index)
      .map((l) => ({ ...l, id: `${day.date}-${l.start}` })),
    ...blocks.filter((b) => b.date === day.date),
  ]

  const days = daysOfWeek(week).map((day) => ({
    ...day,
    events: eventsOn(day).sort((a, b) => a.start.localeCompare(b.start)),
    deadlines: deadlines.filter((d) => d.date === day.date),
  }))

  const goToWeek = (number, nextView = view) =>
    withViewTransition(() => {
      setWeek(number)
      setView(nextView)
    }, 'local')

  const remove = (item, deleteItem, restore) => {
    withViewTransition(() => {
      deleteItem()
      setFocusId(null)
      setMessage('')
      setRemoved({ id: item.id, title: item.title, restore })
    }, 'local')
  }

  const removeBlock = (block) =>
    remove(
      block,
      () => onRemoveBlock(block.id),
      () => onAddBlock(block),
    )

  const removeTask = (task) => {
    const index = unplanned.indexOf(task)
    remove(
      task,
      () => setUnplanned((list) => list.filter((t) => t.id !== task.id)),
      () => setUnplanned((list) => list.toSpliced(index, 0, task)),
    )
  }

  const undo = () =>
    withViewTransition(() => {
      removed.restore()
      setFocusId(removed.id)
      setRemoved(null)
    }, 'local')

  const openDialog = (title = '', taskId = null) => {
    setDraft({ title, taskId })
    setError('')
    dialogRef.current.showModal()
  }

  const submit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const day = days[Number(data.get('day'))]
    const start = data.get('start')
    const duration = Number(data.get('duration'))
    const end = addHours(start, duration)

    if (start < '08:00' || end > '18:00')
      return setError('Kies een blok tussen 08:00 en 18:00.')
    const clash = day.events.find(
      (ev) => toSlot(start) < toSlot(ev.end) && toSlot(end) > toSlot(ev.start),
    )
    if (clash)
      return setError(
        `Overlapt met ${clash.title} (${clash.start} – ${clash.end}).`,
      )

    const title = data.get('title').trim()
    dialogRef.current.close()
    withViewTransition(() => {
      onAddBlock({
        id: crypto.randomUUID(),
        date: day.date,
        start,
        end,
        title,
        detail: `Gepland · ${formatHours(duration)}`,
        kind: 'planned',
      })
      setUnplanned((list) => list.filter((t) => t.id !== draft.taskId))
      setView('week')
    }, 'local')
    setMessage(`${title} ingepland op ${day.label} ${day.number}, ${start}.`)
  }

  const addTask = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const title = new FormData(form).get('task').trim()
    if (!title) return
    setUnplanned((list) => [
      ...list,
      { id: crypto.randomUUID(), title, detail: 'Eigen taak' },
    ])
    form.reset()
    ownTaskRef.current.open = false
  }

  // Weeks 8 – 12 cover 2 November to 6 December 2026
  const monthWeeks = [8, 9, 10, 11, 12]

  return (
    <div className="planner">
      <section className="panel planner__main" aria-label="Planning">
        <div className="planner__toolbar">
          <div className="planner__weeks">
            <IconButton
              variant="soft"
              icon="chevron-left"
              label="Vorige week"
              disabled={week === weekNumbers[0]}
              onClick={() => goToWeek(week - 1)}
            />
            <p
              className="planner__week type-body-strong"
              aria-live="polite"
              aria-atomic="true"
            >
              Week {week}
            </p>
            <IconButton
              variant="soft"
              icon="chevron-right"
              label="Volgende week"
              disabled={week === weekNumbers.at(-1)}
              onClick={() => goToWeek(week + 1)}
            />
          </div>

          <fieldset className="switch">
            <legend className="visually-hidden">Weergave</legend>
            {[
              ['week', 'Week'],
              ['month', 'Maand'],
            ].map(([value, label]) => (
              <label key={value} className="type-body-medium">
                <input
                  className="visually-hidden"
                  type="radio"
                  name={`${id}-view`}
                  checked={view === value}
                  onChange={() => goToWeek(week, value)}
                />
                {label}
              </label>
            ))}
          </fieldset>

          <Button
            icon="plus"
            className="planner__add"
            onClick={() => openDialog()}
          >
            Studieblok
          </Button>
        </div>

        <ul className="planner__legend type-small">
          <li data-kind="lesson">Les (uurrooster)</li>
          <li data-kind="planned">Gepland studieblok</li>
          <li data-kind="done">Gedaan (timer)</li>
          <li data-kind="deadline">Deadline</li>
        </ul>

        <div className="week-container">
          {view === 'week' ? (
            <WeekGrid
              days={days}
              now={now}
              onRemove={removeBlock}
              removeRef={restoreFocus}
            />
          ) : (
            <table className="month type-small">
              <caption className="visually-hidden">November 2026</caption>
              <thead>
                <tr>
                  <th scope="col">Wk</th>
                  {DAY_LABELS.map((d) => (
                    <th key={d} scope="col">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {monthWeeks.map((n) => (
                  <tr key={n}>
                    <th scope="row">
                      <button type="button" onClick={() => goToWeek(n, 'week')}>
                        <span className="visually-hidden">Open week </span>
                        {n}
                      </button>
                    </th>
                    {daysOfWeek(n).map((day) => {
                      const count = blocks.filter(
                        (b) => b.date === day.date,
                      ).length
                      return (
                        <td
                          key={day.date}
                          data-today={day.date === today}
                          aria-current={day.date === today ? 'date' : undefined}
                        >
                          <span className="type-small-medium">
                            {day.number}
                          </span>
                          {deadlines
                            .filter((d) => d.date === day.date)
                            .map((d) => (
                              <span
                                key={d.title}
                                className="week__deadline"
                                data-kind={d.kind}
                              >
                                {d.title}
                              </span>
                            ))}
                          {count > 0 && (
                            <span className="month__blocks">
                              {count} {count === 1 ? 'blok' : 'blokken'}
                            </span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p className="visually-hidden" role="status">
          {message}
        </p>
      </section>

      <div className="planner__side">
        <section className="panel" aria-labelledby={`${id}-unplanned`}>
          <h2 id={`${id}-unplanned`} className="type-h2">
            Nog in te plannen
          </h2>
          <p className="type-small planner__hint">
            {unplanned.length
              ? 'Taken met een deadline maar nog zonder studieblok.'
              : 'Alles is ingepland.'}
          </p>
          <ul className="planner__tasks">
            {unplanned.map((t) => (
              <li key={t.id} className="unplanned">
                <div className="unplanned__head">
                  <p className="type-body-strong">{t.title}</p>
                  <button
                    type="button"
                    ref={restoreFocus(t.id)}
                    className="remove-button"
                    aria-label={`Verwijderen: ${t.title}`}
                    onClick={() => removeTask(t)}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
                <p className="type-small planner__hint">{t.detail}</p>
                <button
                  type="button"
                  className="pill type-small-medium"
                  aria-label={`Inplannen: ${t.title}`}
                  onClick={() => openDialog(t.title, t.id)}
                >
                  <Icon name="calendar" size={20} />
                  Inplannen
                </button>
              </li>
            ))}
          </ul>
          <details ref={ownTaskRef} className="own-task">
            <summary className="pill type-body-medium">
              <Icon name="plus" size={20} />
              Eigen taak
            </summary>
            <form onSubmit={addTask}>
              <input
                className="field type-body"
                name="task"
                aria-label="Naam van de taak"
                placeholder="Naam van de taak"
                required
              />
              <Button type="submit">Toevoegen</Button>
            </form>
          </details>
        </section>
      </div>

      <div className="undo type-small" data-open={Boolean(removed)}>
        <p role="status">{removed && `${removed.title} verwijderd.`}</p>
        {removed && (
          <>
            {/* key + autoFocus: the deleted button is gone, so focus moves here */}
            <button
              key={removed.id}
              type="button"
              className="undo__action type-small-medium"
              autoFocus
              onClick={undo}
            >
              Ongedaan maken
            </button>
            <button
              type="button"
              className="remove-button"
              aria-label="Melding sluiten"
              onClick={() => setRemoved(null)}
            >
              <Icon name="close" size={16} />
            </button>
          </>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="block-dialog"
        aria-labelledby={`${id}-dialog`}
        closedby="any"
      >
        {/* key: a new draft starts with a fresh form */}
        <form key={`${draft.taskId}-${draft.title}`} onSubmit={submit}>
          <h2 id={`${id}-dialog`} className="type-h2">
            Studieblok plannen · week {week}
          </h2>
          <label className="type-small-medium">
            Taak
            <input
              className="field type-body"
              name="title"
              defaultValue={draft.title}
              required
              pattern=".*\S.*"
            />
          </label>
          <label className="type-small-medium">
            Dag
            <select className="field type-body" name="day" defaultValue="6">
              {days.map((d) => (
                <option key={d.date} value={d.index}>
                  {d.label} {d.number}
                </option>
              ))}
            </select>
          </label>
          <label className="type-small-medium">
            Start
            <input
              className="field type-body"
              type="time"
              name="start"
              defaultValue="10:00"
              min="08:00"
              max="17:00"
              step="900"
              required
            />
          </label>
          <label className="type-small-medium">
            Duur
            <select
              className="field type-body"
              name="duration"
              defaultValue="2"
            >
              {DURATIONS.map((d) => (
                <option key={d} value={d}>
                  {formatHours(d)}
                </option>
              ))}
            </select>
          </label>
          <p className="block-dialog__error type-small" role="alert">
            {error}
          </p>
          <div className="block-dialog__actions">
            <Button
              variant="secondary"
              onClick={() => dialogRef.current.close()}
            >
              Annuleren
            </Button>
            <Button type="submit">Inplannen</Button>
          </div>
        </form>
      </dialog>
    </div>
  )
}
