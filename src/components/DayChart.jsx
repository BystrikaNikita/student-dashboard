import { formatHours } from '../utils/format'
import PlanBar from './PlanBar'
import './DayChart.css'

const HEIGHT = 7 // rem, highest bar
const STUB = 0.25 // rem, day without planning

/** Study time per day for one module: custom SVG with a hidden table. */
export default function DayChart({ days, today }) {
  const max = Math.max(1, ...days.map((d) => Math.max(d.planned, d.done)))
  const slot = 100 / days.length

  return (
    <>
      <svg className="day-chart" aria-hidden="true">
        {days.map((d, i) => {
          const done = (d.done / max) * HEIGHT
          const box = (h) => ({
            x: `${i * slot + 1}%`,
            width: `${slot - 2}%`,
            y: `${HEIGHT - h + 0.125}rem`,
            height: `${h}rem`,
          })
          return (
            <g key={d.day} data-today={d.day === today || undefined}>
              <title>
                {`${d.day}: ${formatHours(d.done)} gedaan van ${formatHours(d.planned)} gepland`}
              </title>
              {d.planned || d.done ? (
                <PlanBar
                  planned={box((d.planned / max) * HEIGHT)}
                  done={d.done > 0 ? box(done) : null}
                  shape={box((Math.max(d.planned, d.done) / max) * HEIGHT)}
                  plannedClass="day-chart__planned"
                  doneClass="day-chart__done"
                />
              ) : (
                <rect className="day-chart__empty" style={box(STUB)} />
              )}
              <text x={`${i * slot + slot / 2}%`} y={`${HEIGHT + 1.5}rem`}>
                {d.day}
              </text>
            </g>
          )
        })}
      </svg>

      <table className="visually-hidden">
        <caption>Studietijd per dag, deze week</caption>
        <thead>
          <tr>
            <th scope="col">Dag</th>
            <th scope="col">Gepland</th>
            <th scope="col">Gedaan</th>
          </tr>
        </thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.day}>
              <th scope="row">{d.day}</th>
              <td>{formatHours(d.planned)}</td>
              <td>{formatHours(d.done)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
