import { useState } from 'react'
import IconButton from './IconButton'
import './Calendar.css'

const DAYS = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']
const KINDS = {
  today: 'Vandaag',
  overdue: 'Te laat',
  deadline: 'Deadline',
  resit: 'Herkansing',
}
const monthFormatter = new Intl.DateTimeFormat('nl-BE', { month: 'long' })
const pad = (n) => String(n).padStart(2, '0')

export default function Calendar({ today, marks }) {
  const [year, month] = today.split('-').map(Number)
  const [monthShift, setMonthShift] = useState(0)
  const firstDay = new Date(year, month - 1 + monthShift, 1)
  const j = firstDay.getFullYear()
  const m = firstDay.getMonth()
  const offset = (firstDay.getDay() + 6) % 7
  const count = new Date(j, m + 1, 0).getDate()
  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: count }, (_, i) => i + 1),
  ]
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) =>
    cells.slice(i * 7, i * 7 + 7),
  )
  const name = monthFormatter
    .format(firstDay)
    .replace(/^./, (c) => c.toUpperCase())

  return (
    <div className="calendar">
      <div className="panel__header">
        <h2 className="type-h2" aria-live="polite">
          {name}
          {j !== year && ` ${j}`}
        </h2>
        <div className="calendar__buttons">
          <IconButton
            variant="soft"
            icon="chevron-left"
            label="Vorige maand"
            onClick={() => setMonthShift((v) => v - 1)}
          />
          <IconButton
            variant="soft"
            icon="chevron-right"
            label="Volgende maand"
            onClick={() => setMonthShift((v) => v + 1)}
          />
        </div>
      </div>

      <table className="calendar__table type-small">
        <caption className="visually-hidden">
          Kalender {name} {j}
        </caption>
        <thead>
          <tr>
            {DAYS.map((d) => (
              <th key={d} scope="col">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((day, k) => {
                if (!day) return <td key={k} />
                const iso = `${j}-${pad(m + 1)}-${pad(day)}`
                const kind = iso === today ? 'today' : marks[iso]
                return (
                  <td key={k}>
                    <span
                      data-kind={kind}
                      aria-current={kind === 'today' ? 'date' : undefined}
                    >
                      {day}
                      {kind && (
                        <span className="visually-hidden">, {KINDS[kind]}</span>
                      )}
                    </span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="legend type-small">
        {Object.entries(KINDS).map(([kind, label]) => (
          <li key={kind} data-kind={kind}>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
