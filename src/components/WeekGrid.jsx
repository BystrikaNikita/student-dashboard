import { FIRST_HOUR, LAST_HOUR, toSlot } from '../utils/time'
import Icon from './Icon'
import './WeekGrid.css'

const hours = Array.from(
  { length: LAST_HOUR - FIRST_HOUR },
  (_, i) => `${String(FIRST_HOUR + i).padStart(2, '0')}:00`,
)

const KIND_LABEL = {
  lesson: 'Les',
  planned: 'Gepland studieblok',
  done: 'Gedaan',
  running: 'Timer loopt',
}

/**
 * Week planner. The markup is one list per day, so it reads well for screen
 * readers; on wide containers CSS grid places every event on its time.
 */
export default function WeekGrid({ days, now, onRemove, removeRef }) {
  return (
    <div className="week">
      <div className="week__axis type-small" aria-hidden="true">
        <span className="week__axis-label">Deadline</span>
        {hours.map((hour) => (
          <span key={hour} style={{ gridRow: `${toSlot(hour) + 3} / span 4` }}>
            {hour}
          </span>
        ))}
      </div>

      <ol className="week__days">
        {days.map((day) => (
          <li
            key={day.date}
            className="week__day"
            data-empty={!day.events.length && !day.deadlines.length}
          >
            <h3 className="week__date" data-today={day.date === now.date}>
              <span className="type-small-medium">{day.label}</span>{' '}
              <span className="type-body-strong">{day.number}</span>
              {day.date === now.date && (
                <span className="visually-hidden"> (vandaag)</span>
              )}
            </h3>

            <ul className="week__deadlines">
              {day.deadlines.map((d) => (
                <li
                  key={d.title}
                  className="week__deadline type-small-medium"
                  data-kind={d.kind}
                  title={d.title}
                >
                  <span className="visually-hidden">Deadline: </span>
                  {d.title}
                </li>
              ))}
            </ul>

            <ul className="week__events">
              {day.events.map((e) => (
                <li
                  key={e.id}
                  className="event type-small"
                  data-kind={e.kind}
                  style={{
                    '--from': toSlot(e.start) + 1,
                    '--to': toSlot(e.end) + 1,
                  }}
                >
                  <span className="visually-hidden">
                    {KIND_LABEL[e.kind]}, {e.start} tot {e.end}:{' '}
                  </span>
                  <span className="event__time" aria-hidden="true">
                    {e.start} – {e.end}
                  </span>
                  <span className="event__title type-small-medium">
                    {e.title}
                  </span>
                  <span className="event__detail">
                    {e.kind === 'done' && <Icon name="check" size={16} />}
                    {e.detail}
                  </span>
                  {(e.kind === 'planned' || e.kind === 'done') && (
                    <button
                      type="button"
                      ref={removeRef(e.id)}
                      className="remove-button event__remove"
                      aria-label={`Verwijderen: ${e.title}, ${day.label} ${day.number}, ${e.start}`}
                      onClick={() => onRemove(e)}
                    >
                      <Icon name="close" size={16} />
                    </button>
                  )}
                </li>
              ))}
              {day.date === now.date && (
                <li
                  className="week__now"
                  aria-hidden="true"
                  style={{ '--from': toSlot(now.time) + 1 }}
                />
              )}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
