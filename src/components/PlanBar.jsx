import { useId } from 'react'
import './PlanBar.css'

/**
 * One "planned vs done" bar inside an SVG chart.
 * - Planned: dashed outline. pathLength="100" lets the dash pattern close
 *   exactly, whatever the size of the bar.
 * - Done: masked with the shape of the bar, so it gets the same corners.
 *   A mask (unlike clipPath) also includes the width of the outline.
 *
 * `shape` is the outer bar: the planned box, or the done box if that is taller.
 */
export default function PlanBar({
  planned,
  done,
  shape,
  plannedClass,
  doneClass,
}) {
  const maskId = useId()
  return (
    <g className="plan-bar">
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x="-5%"
        y="-50%"
        width="110%"
        height="200%"
      >
        <rect className={plannedClass} style={shape} />
      </mask>
      <rect className={plannedClass} style={planned} pathLength="100" />
      {done && (
        <g mask={`url(#${maskId})`}>
          <rect className={`plan-bar__done ${doneClass}`} style={done} />
        </g>
      )}
    </g>
  )
}
