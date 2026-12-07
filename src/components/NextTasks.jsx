import { upcomingTasks } from '../data/moduleDetails'
import { formatSession } from '../utils/format'
import Button from './Button'
import IconButton from './IconButton'
import './NextTasks.css'

const SHOWN = 4

/**
 * Shown after "Stop en opslaan": what was saved and the nearest tasks. A native
 * <dialog>, opened and closed by buttons with commandfor/command.
 */
export default function NextTasks({ timer }) {
  const { saved, start } = timer
  const tasks = upcomingTasks
    .filter((t) => t.title !== saved?.task)
    .slice(0, SHOWN)

  return (
    <dialog
      id="next-tasks"
      className="next-tasks"
      aria-labelledby="next-tasks-title"
      closedby="any"
    >
      <h2 id="next-tasks-title" className="type-h2">
        Wat nu?
      </h2>
      {saved && (
        <p className="type-body next-tasks__soft">
          {formatSession(saved.seconds)} opgeslagen voor {saved.task}.
        </p>
      )}
      <h3 className="type-label next-tasks__soft">Eerstvolgende taken</h3>
      <ul className="next-tasks__list">
        {tasks.map((t) => (
          <li key={t.id} data-kind={t.kind}>
            <p className="next-tasks__date">
              <span className="type-body-strong">{t.day}</span>
              <span className="type-small">{t.month}</span>
            </p>
            <div className="next-tasks__info">
              <p className="type-body-strong">{t.title}</p>
              <p className="type-small next-tasks__soft">
                {t.module} · {t.due}
              </p>
            </div>
            <IconButton
              variant="soft"
              icon="start"
              label={`Start timer voor ${t.title}`}
              commandfor="next-tasks"
              command="close"
              onClick={() => start(t.title, t.module)}
            />
          </li>
        ))}
      </ul>
      <Button variant="secondary" commandfor="next-tasks" command="close">
        Sluiten
      </Button>
    </dialog>
  )
}
