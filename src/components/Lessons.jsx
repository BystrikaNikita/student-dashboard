import { CURRENT_WEEK } from '../data/moduleDetails'
import Icon from './Icon'
import './Lessons.css'

const TYPES = {
  theory: { label: 'Theorie', icon: 'modules' },
  practice: { label: 'Praktijk', icon: 'file' },
  self: { label: 'Zelfstudie', icon: 'clock' },
}

const FIRST_SHOWN = CURRENT_WEEK - 1

/**
 * Lesson content per week. Weeks open with native <details>; the type filter and
 * "show all weeks" work without JavaScript through :has() (Lessons.css).
 */
export default function Lessons({ weeks, doneItems, onToggleItem }) {
  const isDone = (week, it) => doneItems[it.id] ?? week.number < CURRENT_WEEK

  return (
    <section className="panel lessons" aria-labelledby="lessons-title">
      <div className="lessons__header">
        <h2 id="lessons-title" className="type-h2">
          Lesinhoud
        </h2>
        <p className="type-small lessons__meta">
          {weeks.length} weken · theorie, labo en zelfstudie
        </p>
        <fieldset className="lessons__filter">
          <legend className="visually-hidden">Filter op type</legend>
          {[['all', { label: 'Alles' }], ...Object.entries(TYPES)].map(
            ([value, { label }]) => (
              <label key={value} className="type-small-medium">
                <input
                  className="visually-hidden"
                  type="radio"
                  name="lesson-type"
                  value={value}
                  defaultChecked={value === 'all'}
                />
                {label}
              </label>
            ),
          )}
        </fieldset>
      </div>

      <ul className="lessons__weeks">
        {weeks.map((week) => {
          const done = week.items.filter((it) => isDone(week, it)).length
          const complete = done === week.items.length
          const current = week.number === CURRENT_WEEK
          return (
            <li key={week.number} data-earlier={week.number < FIRST_SHOWN}>
              <details className="week-block" open={current}>
                <summary>
                  <span className="week-block__title">
                    <span className="type-body-strong">
                      Week {week.number} · {week.topic}
                    </span>
                    <span className="type-small lessons__meta">
                      {week.range}
                    </span>
                  </span>
                  {complete && (
                    <span className="chip type-small-medium" data-kind="done">
                      Afgerond
                    </span>
                  )}
                  {current && !complete && (
                    <span className="chip type-small-medium">Deze week</span>
                  )}
                  <span className="type-small lessons__meta week-block__count">
                    {week.number > CURRENT_WEEK && !done
                      ? `${week.items.length} onderdelen`
                      : `${done} van ${week.items.length} gedaan`}
                  </span>
                  <Icon name="chevron-down" size={16} />
                </summary>

                <ul className="week-block__items">
                  {week.items.map((it) => (
                    <li key={it.id} className="lesson" data-type={it.type}>
                      <span className="lesson__icon">
                        <Icon name={TYPES[it.type].icon} size={20} />
                      </span>
                      <div className="lesson__info">
                        <p className="type-label lessons__meta">
                          {TYPES[it.type].label} · {it.format}
                        </p>
                        <p className="type-body-strong lesson__title">
                          {it.title}
                        </p>
                        <p className="type-small lesson__sub">{it.meta}</p>
                      </div>
                      <div className="lesson__end">
                        {/* Mock: there are no real files */}
                        <button
                          type="button"
                          className="lesson__material type-small-medium"
                          popoverTarget="no-file"
                          aria-label={`${it.material}: ${it.title}`}
                        >
                          {it.material}
                        </button>
                        {it.today && (
                          <span className="chip type-small-medium">
                            Vandaag
                          </span>
                        )}
                        <input
                          type="checkbox"
                          className="lesson__check"
                          checked={isDone(week, it)}
                          onChange={(e) =>
                            onToggleItem(it.id, e.target.checked)
                          }
                          aria-label={`Gedaan: ${it.title}`}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          )
        })}
      </ul>

      <label className="lessons__all type-small-medium">
        <input className="visually-hidden" type="checkbox" />
        <span data-when="closed">Toon alle {weeks.length} weken</span>
        <span data-when="open">Toon minder weken</span>
        <Icon name="arrow" size={16} />
      </label>

      <p id="no-file" popover="auto" className="lessons__popover type-body">
        Dit is een demo: er is geen echt bestand.
      </p>
    </section>
  )
}
