import { useState } from 'react'
import { formatHours } from '../utils/format'
import PlanBar from './PlanBar'
import './StudyChart.css'

const sum = (points, field) => points.reduce((t, p) => t + p[field], 0)

const CHART_HEIGHT = 3.375 // rem, tallest bar

/**
 * Study time: custom SVG chart. x and width in %, height in rem, so the text
 * is not distorted and scales with the user's font size.
 * The bars are "slots": when switching period they move and grow with a CSS
 * transition on the SVG geometry.
 */
export default function StudyChart({ periods }) {
  const [id, setId] = useState(periods[0].id)
  const [selected, setSelected] = useState(null)
  const period = periods.find((p) => p.id === id)
  const { points } = period
  const slots = Math.max(...periods.map((p) => p.points.length))
  const max = Math.max(...points.map((p) => Math.max(p.planned, p.done)))
  const done = sum(points, 'done')
  const planned = sum(points, 'planned')
  const detail = selected === null ? null : points[selected]
  const slotWidth = 100 / points.length

  return (
    <section className="panel study-time" aria-labelledby="study-time-title">
      <div className="panel__header">
        <h2 id="study-time-title" className="type-h2">
          Studietijd
        </h2>
        <select
          className="study-time__select type-small-medium"
          aria-label="Periode"
          value={id}
          onChange={(e) => {
            setId(e.target.value)
            setSelected(null)
          }}
        >
          {periods.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <p className="study-time__figure" aria-live="polite">
        <strong className="type-figure">
          {formatHours(detail ? detail.done : done)}
        </strong>
        <span className="type-small">
          {detail
            ? `${detail.name} · van ${formatHours(detail.planned)} gepland`
            : `van ${formatHours(planned)} gepland · ${Math.round((done / planned) * 100)}%`}
        </span>
      </p>

      {/* Leaving is handled on the whole chart, so the gaps between two slots
          keep the last one instead of flashing the total. */}
      <svg
        className="chart"
        role="group"
        aria-label="Studietijd per periode"
        onPointerLeave={() => setSelected(null)}
      >
        {Array.from({ length: slots }, (_, i) => {
          const p = points[i]
          const x = `${(p ? i : points.length) * slotWidth + 0.6}%`
          const w = p ? `${slotWidth - 1.2}%` : '0%'
          const barHeight = (u) => (p ? (u / max) * CHART_HEIGHT : 0)
          const bar = (h) => ({
            x,
            width: w,
            height: `${h}rem`,
            y: `${CHART_HEIGHT - h}rem`,
          })
          return (
            <g
              key={i}
              className="chart__slot"
              data-current={p?.label === period.current || undefined}
              tabIndex={p ? 0 : -1}
              role={p ? 'img' : undefined}
              aria-hidden={p ? undefined : true}
              aria-label={
                p
                  ? `${p.name}: ${formatHours(p.done)} gedaan van ${formatHours(p.planned)} gepland`
                  : undefined
              }
              onPointerEnter={() => p && setSelected(i)}
              data-selected={selected === i || undefined}
              onFocus={() => p && setSelected(i)}
              onBlur={() => setSelected(null)}
            >
              {/* invisible hit area over the full height */}
              <rect className="chart__hit" x={x} width={w} height="100%" />
              <PlanBar
                planned={bar(barHeight(p?.planned))}
                done={bar(barHeight(p?.done))}
                shape={bar(barHeight(p && Math.max(p.planned, p.done)))}
                plannedClass="chart__planned"
                doneClass="chart__done"
              />
              {p && !p.planned && !p.done && (
                <rect
                  className="chart__zero"
                  style={{ x, width: w, y: `${CHART_HEIGHT - 0.25}rem` }}
                />
              )}
              {p && (
                <text
                  x={`${(i + 0.5) * slotWidth}%`}
                  y={`${CHART_HEIGHT + 1.25}rem`}
                >
                  {p.label}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      <ul className="legend type-small">
        <li data-kind="done">
          Gedaan · {formatHours(detail ? detail.done : done)}
        </li>
        <li data-kind="planned">
          Gepland · {formatHours(detail ? detail.planned : planned)}
        </li>
      </ul>

      <table className="visually-hidden">
        <caption>Studietijd, {period.label}</caption>
        <thead>
          <tr>
            <th scope="col">Periode</th>
            <th scope="col">Gepland</th>
            <th scope="col">Gedaan</th>
          </tr>
        </thead>
        <tbody>
          {points.map((p) => (
            <tr key={p.name}>
              <th scope="row">{p.name}</th>
              <td>{formatHours(p.planned)}</td>
              <td>{formatHours(p.done)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
