import { formatHours } from '../utils/format'
import './StudyChart.css' // shared bar and legend styles
import './WeekChart.css'

const HEIGHT = 8 // rem, highest bar

/**
 * Study time per week: custom SVG chart. Bars are fixed slots, so switching the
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
          const width = shown ? slotWidth * 0.4 : 0
          const bar = (hours, shift) => {
            const h = shown ? (hours / max) * HEIGHT : 0
            return {
              x: `${x + slotWidth * shift}%`,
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
              <rect
                className="chart__planned"
                style={bar(w.planned, 0.08)}
                pathLength="100"
              />
              <rect className="chart__done" style={bar(w.done, 0.52)} />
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
