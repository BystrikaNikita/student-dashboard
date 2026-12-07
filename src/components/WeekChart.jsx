import { formatHours } from '../utils/format'
import PlanBar from './PlanBar'
import './StudyChart.css' // shared bar and legend styles
import './WeekChart.css'

const HEIGHT = 8 // rem, highest bar

/**
 * Study time per week: custom SVG chart with the same bars as the study chart on
 * the overview (done fills the planned outline). Bars are fixed slots, so switching the
 * range moves and grows them with a CSS transition on the SVG geometry.
 */
export default function WeekChart({ weeks, allWeeks, currentWeek }) {
  const max = Math.max(...allWeeks.map((w) => Math.max(w.planned, w.done)))
  const slotWidth = 100 / weeks.length

  return (
    <>
      <svg className="week-chart" aria-hidden="true">
        {allWeeks.map((w) => {
          const i = weeks.indexOf(w)
          const shown = i !== -1
          const x = shown ? i * slotWidth : 0
          const width = shown ? slotWidth - 1.2 : 0
          const bar = (hours) => {
            const h = shown ? (hours / max) * HEIGHT : 0
            return {
              x: `${shown ? x + 0.6 : 0}%`,
              width: `${width}%`,
              height: `${h}rem`,
              y: `${HEIGHT - h + 0.125}rem`,
            }
          }
          return (
            <g
              key={w.week}
              className="week-chart__slot"
              data-current={w.week === currentWeek || undefined}
              data-hidden={!shown || undefined}
            >
              <title>
                {`Week ${w.week}: ${formatHours(w.done)} gedaan van ${formatHours(w.planned)} gepland`}
              </title>
              <PlanBar
                planned={bar(w.planned)}
                done={bar(w.done)}
                shape={bar(Math.max(w.planned, w.done))}
                plannedClass="chart__planned"
                doneClass="chart__done"
              />
              <text x={`${x + slotWidth / 2}%`} y={`${HEIGHT + 1.5}rem`}>
                Wk {w.week}
              </text>
            </g>
          )
        })}
      </svg>

      <table className="visually-hidden">
        <caption>Studietijd per week</caption>
        <thead>
          <tr>
            <th scope="col">Week</th>
            <th scope="col">Gepland</th>
            <th scope="col">Gedaan</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w.week}>
              <th scope="row">Week {w.week}</th>
              <td>{formatHours(w.planned)}</td>
              <td>{formatHours(w.done)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
