import { useState } from 'react'
import Icon from '../components/Icon'
import WeekChart from '../components/WeekChart'
import {
  credits,
  HOURS_PER_CREDIT,
  insight,
  keyFigures,
  moduleTime,
  ranges,
  studyWeeks,
} from '../data/statistics'
import { periods } from '../data/dashboard'
import { user } from '../data/topbar'
import { formatHours } from '../utils/format'
import './StatisticsPage.css'

const average = (list, field) =>
  list.reduce((sum, w) => sum + w[field], 0) / list.length

export default function StatisticsPage({ rangeId }) {
  const [selected, setSelected] = useState(null)
  const range = ranges.find((r) => r.id === rangeId)
  const weeks = studyWeeks.slice(-range.weeks)
  const current = studyWeeks.at(-1)
  // One week is shown per day; "average per week" then covers the semester.
  const isWeek = range.weeks === 1
  const averaged = isWeek ? studyWeeks : weeks
  // the current week is not finished yet, so it does not count for "done"
  const averageDone = formatHours(average(averaged.slice(0, -1), 'done'))
  const averagePlanned = formatHours(average(averaged, 'planned'))
  // Seven days or seven weeks: the chart reuses the same seven bars.
  const slots = isWeek
    ? periods[0].points.map((p) => ({
        ...p,
        shown: true,
        current: p.label === periods[0].current,
      }))
    : studyWeeks.map((w) => ({
        label: `Wk ${w.week}`,
        name: `Week ${w.week}`,
        planned: w.planned,
        done: w.done,
        shown: weeks.includes(w),
        current: w === current,
      }))
  // A bar that the new period hides is no longer selected.
  const detail = slots[selected]?.shown ? slots[selected] : null
  const legendValue = (field, averageValue) => {
    if (detail) return formatHours(detail[field])
    return isWeek ? formatHours(current[field]) : `gem. ${averageValue}`
  }
  const behind = keyFigures.modulesTotal - keyFigures.modulesOnTrack

  const figures = [
    {
      label: 'Gedaan deze week',
      value: formatHours(current.done),
      note: `van ${formatHours(current.planned)} gepland`,
    },
    {
      label: 'Gemiddeld per week',
      value: averageDone,
      note: `gepland: ${averagePlanned}`,
    },
    {
      label: 'Modules op schema',
      value: `${keyFigures.modulesOnTrack} / ${keyFigures.modulesTotal}`,
      note: `${behind} lopen achter`,
      alert: true,
    },
    {
      label: 'Taken op tijd',
      value: `${keyFigures.tasksOnTime} / ${keyFigures.tasksTotal}`,
      note: `${keyFigures.tasksLate} te laat dit semester`,
      alert: true,
    },
  ]

  return (
    <div className="statistics">
      <ul className="figures">
        {figures.map((f) => (
          <li key={f.label} className="figure">
            <p className="type-small-medium figure__label">{f.label}</p>
            <p className="type-display">{f.value}</p>
            <p
              className={`type-small-medium${f.alert ? ' figure__alert' : ''}`}
            >
              {f.note}
            </p>
          </li>
        ))}
      </ul>

      <div className="statistics__row">
        <section className="panel" aria-labelledby="week-time-title">
          <div className="panel__header">
            <h2 id="week-time-title" className="type-h2">
              Studietijd per {isWeek ? 'dag' : 'week'}
            </h2>
            <ul
              className="legend type-small-medium week-legend"
              aria-live="polite"
            >
              <li data-kind="done">
                Gedaan · {legendValue('done', averageDone)}
              </li>
              <li data-kind="planned">
                Gepland · {legendValue('planned', averagePlanned)}
              </li>
            </ul>
          </div>
          <WeekChart
            slots={slots}
            caption={`Studietijd per ${isWeek ? 'dag, deze week' : 'week'}`}
            unit={isWeek ? 'Dag' : 'Week'}
            selected={selected}
            onSelect={setSelected}
          />
        </section>

        <section className="insight" aria-labelledby="insight-title">
          <p className="type-label insight__soft">Inzicht</p>
          <h2 id="insight-title" className="type-h2">
            {insight.title}
          </h2>
          <p className="insight__soft">{insight.text}</p>
          <a className="insight__action type-body-strong" href="/calendar">
            <Icon name="plus" size={16} />
            {insight.action}
          </a>
        </section>
      </div>

      <div className="statistics__row">
        <section className="panel module-time">
          <table role="table">
            <caption>
              <span className="type-h2">Tijd per module</span>{' '}
              <span className="type-small module-time__meta">
                norm = sp × {HOURS_PER_CREDIT}u
              </span>
            </caption>
            <thead className="type-label" role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">
                  Module
                </th>
                <th
                  role="columnheader"
                  scope="col"
                  className="module-time__extra"
                >
                  sp
                </th>
                <th role="columnheader" scope="col">
                  Gestudeerd
                </th>
                <th role="columnheader" scope="col">
                  Van de norm
                </th>
                <th
                  role="columnheader"
                  scope="col"
                  className="module-time__extra"
                >
                  Nog nodig
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {moduleTime.map((m) => {
                const norm = m.credits * HOURS_PER_CREDIT
                const percent = Math.round((m.hours / norm) * 100)
                return (
                  <tr
                    key={m.name}
                    role="row"
                    data-behind={m.behind || undefined}
                  >
                    <th
                      role="rowheader"
                      scope="row"
                      className="type-body-strong"
                    >
                      {m.name}
                    </th>
                    <td role="cell" className="module-time__extra">
                      {m.credits}
                    </td>
                    <td role="cell" className="module-time__hours">
                      {m.hours}u
                    </td>
                    <td role="cell">
                      <span className="module-time__norm">
                        <span className="module-time__bar" aria-hidden="true">
                          <span style={{ inlineSize: `${percent}%` }} />
                        </span>
                        <span className="module-time__percent type-small-medium">
                          {m.behind && <Icon name="warning" size={16} />}
                          {percent}%
                          {m.behind && (
                            <span className="visually-hidden">
                              , loopt achter
                            </span>
                          )}
                        </span>
                      </span>
                    </td>
                    <td role="cell" className="module-time__extra">
                      ± {norm - m.hours}u
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

        <section className="panel" aria-labelledby="credits-title">
          <h2 id="credits-title" className="type-h2">
            Studiepunten
          </h2>
          <p className="credits__total">
            <strong className="type-figure">{credits.earned}</strong>{' '}
            <span className="type-small">
              / {credits.total} sp · {user.degree}
            </span>
          </p>
          <div className="credits__bar" aria-hidden="true">
            <span style={{ flexGrow: credits.earned }} data-kind="earned" />
            <span style={{ flexGrow: credits.active }} data-kind="active" />
            <span
              style={{
                flexGrow: credits.total - credits.earned - credits.active,
              }}
            />
          </div>
          <dl className="credits__list">
            <div>
              <dt className="type-body-medium">
                Behaald
                <span className="type-small">Jaar 1 · 9 sp nog open</span>
              </dt>
              <dd className="type-body-strong">{credits.earned} sp</dd>
            </div>
            <div>
              <dt className="type-body-medium">
                Bezig dit jaar
                <span className="type-small">
                  6 modules · examens in januari
                </span>
              </dt>
              <dd className="type-body-strong">{credits.active} sp</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  )
}
