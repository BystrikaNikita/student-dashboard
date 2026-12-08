import { formatHours } from '../utils/format'
import PlanBar from './PlanBar'
import './StudyChart.css' // shared bar and legend styles
import './WeekChart.css'

const HEIGHT = 8 // rem, highest bar

/**
 * Study time per week or per day: custom SVG chart. The bars are the same as on
 * the overview (done fills the planned outline). They are fixed slots keyed by
 * position, so switching the period moves and grows them with a CSS transition
 * on the SVG geometry. Hidden slots shrink away.
 * Pointing at or focusing a bar selects it; the page shows its numbers.
 */
export default function WeekChart({
  slots,
  caption,
  unit,
  selected,
  onSelect,
}) {
  const max = Math.max(...slots.map((s) => Math.max(s.planned, s.done)))
  const visible = slots.filter((s) => s.shown)
  const slotWidth = 100 / visible.length

  return (
    <>
      {/* Leaving is handled on the whole chart, so the gaps between two slots
          keep the last one instead of flashing the average. */}
      <svg
        className="week-chart"
        role="group"
        aria-label={caption}
        onPointerLeave={() => onSelect(null)}
      >
        {slots.map((s, index) => {
          const i = visible.indexOf(s)
          const x = s.shown ? i * slotWidth : 0
          const bar = (hours) => {
            const h = s.shown ? (hours / max) * HEIGHT : 0
            return {
              x: `${s.shown ? x + 0.6 : 0}%`,
              width: `${s.shown ? slotWidth - 1.2 : 0}%`,
              height: `${h}rem`,
              y: `${HEIGHT - h + 0.125}rem`,
            }
          }
          return (
            <g
              key={index}
              className="week-chart__slot chart__slot"
              tabIndex={s.shown ? 0 : -1}
              role={s.shown ? 'img' : undefined}
              aria-hidden={s.shown ? undefined : true}
              aria-label={`${s.name}: ${formatHours(s.done)} gedaan van ${formatHours(s.planned)} gepland`}
              onPointerEnter={() => onSelect(index)}
              onFocus={() => onSelect(index)}
              onBlur={() => onSelect(null)}
              data-selected={selected === index || undefined}
              data-current={s.current || undefined}
              data-hidden={!s.shown || undefined}
            >
              {/* invisible hit area over the full height */}
              <rect
                className="chart__hit"
                x={bar(0).x}
                width={bar(0).width}
                height="100%"
              />
              <PlanBar
                planned={bar(s.planned)}
                done={bar(s.done)}
                shape={bar(Math.max(s.planned, s.done))}
                plannedClass="chart__planned"
                doneClass="chart__done"
              />
              {!s.planned && !s.done && (
                <rect
                  className="chart__zero"
                  style={{
                    x: bar(0).x,
                    width: bar(0).width,
                    y: `${HEIGHT - 0.125}rem`,
                  }}
                />
              )}
              <text x={`${x + slotWidth / 2}%`} y={`${HEIGHT + 1.5}rem`}>
                {s.label}
              </text>
            </g>
          )
        })}
      </svg>

      <table className="visually-hidden">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{unit}</th>
            <th scope="col">Gepland</th>
            <th scope="col">Gedaan</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((s) => (
            <tr key={s.name}>
              <th scope="row">{s.name}</th>
              <td>{formatHours(s.planned)}</td>
              <td>{formatHours(s.done)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
