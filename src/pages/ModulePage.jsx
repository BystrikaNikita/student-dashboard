import { useRef } from 'react'
import Button from '../components/Button'
import DayChart from '../components/DayChart'
import FocusTimer from '../components/FocusTimer'
import Icon from '../components/Icon'
import IconButton from '../components/IconButton'
import Lessons from '../components/Lessons'
import { HOURS_PER_CREDIT } from '../data/moduleDetails'
import { formatHours } from '../utils/format'
import './ModulePage.css'

export default function ModulePage({
  details,
  timer,
  doneItems,
  onToggleItem,
  ownTasks,
  onAddTask,
}) {
  const { name, credits, behind, week } = details
  const ownTaskRef = useRef(null)
  const norm = credits * HOURS_PER_CREDIT
  const percent = Math.round((details.hoursDone / norm) * 100)
  const planned = week.reduce((sum, d) => sum + d.planned, 0)
  const done = week.reduce((sum, d) => sum + d.done, 0)
  const tasks = [...details.tasks, ...ownTasks]
  const open = tasks.filter((t) => t.kind !== 'done')

  const addTask = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const title = new FormData(form).get('task').trim()
    if (!title) return
    onAddTask({
      id: crypto.randomUUID(),
      day: '–',
      month: '',
      title,
      detail: 'Eigen taak',
      kind: 'own',
      due: 'geen datum',
    })
    form.reset()
    ownTaskRef.current.open = false
  }

  return (
    <div className="module-page">
      <div className="module-page__grid">
        <FocusTimer module={name} tasks={open} timer={timer} />

        <section className="panel progress-card" aria-labelledby="progress">
          <div className="progress-card__header">
            <h2 id="progress" className="type-h2">
              Voortgang
            </h2>
            <p
              className="chip type-small-medium"
              data-kind={behind ? 'behind' : 'done'}
            >
              {behind ? 'Loopt achter' : 'Op schema'}
            </p>
          </div>
          <p className="progress-card__figure">
            <span className="type-figure">
              {formatHours(details.hoursDone)}
            </span>{' '}
            <span className="type-small">
              van ± {norm}u · {credits} sp × {HOURS_PER_CREDIT}u
            </span>
          </p>
          <div className="progress-card__bar" data-behind={behind}>
            <progress value={percent} max="100" aria-label="Deel van de norm" />
            <span className="type-small-medium">{percent}% van de norm</span>
          </div>
          <dl className="progress-card__list">
            {[
              [
                'Deze week',
                `${formatHours(done)} gedaan · ${formatHours(planned)} gepland`,
              ],
              ['Volgende studieblok', details.nextBlock],
              ['Evaluatie', details.evaluation],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="type-small">{term}</dt>
                <dd className="type-body-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Lessons
          weeks={details.weeks}
          doneItems={doneItems}
          onToggleItem={onToggleItem}
        />

        <div className="module-page__side">
          <section className="panel about" aria-labelledby="about">
            <h2 id="about" className="type-h2">
              Over deze module
            </h2>
            <p className="about__text">{details.about}</p>
            <h3 className="type-body-strong">Leerdoelen</h3>
            <ul className="about__goals">
              {details.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
            <button
              type="button"
              className="about__link type-small-medium"
              commandfor="study-sheet"
              command="show-modal"
            >
              Studiefiche bekijken
              <Icon name="arrow" size={16} />
            </button>
            <dialog
              id="study-sheet"
              className="study-sheet"
              aria-labelledby="study-sheet-title"
              closedby="any"
            >
              <h2 id="study-sheet-title" className="type-h2">
                Studiefiche · {name}
              </h2>
              <p>
                {credits} studiepunten · jaar {details.year} · ± {norm} uur werk
              </p>
              <p>Evaluatie: {details.evaluation}</p>
              <p>{details.about}</p>
              <Button commandfor="study-sheet" command="close">
                Sluiten
              </Button>
            </dialog>
          </section>

          <section className="panel week-time" aria-labelledby="week-time">
            <h2 id="week-time" className="type-h2">
              Tijd deze week
            </h2>
            <p className="progress-card__figure">
              <span className="type-figure">{formatHours(done)}</span>{' '}
              <span className="type-small">
                van {formatHours(planned)} gepland
              </span>
            </p>
            <DayChart days={week} today="Di" />
          </section>
        </div>

        <section className="panel module-tasks" aria-labelledby="tasks">
          <div className="module-tasks__header">
            <h2 id="tasks" className="type-h2">
              Taken
            </h2>
            <p className="type-small module-tasks__meta">
              {tasks.length} {tasks.length === 1 ? 'taak' : 'taken'}
              {details.work && ` · ${details.work}`}
            </p>
            <details ref={ownTaskRef} className="module-tasks__own">
              <summary className="type-small-medium">
                <Icon name="plus" size={16} />
                Eigen taak
              </summary>
              <form onSubmit={addTask}>
                <input
                  className="type-body"
                  name="task"
                  aria-label="Naam van de taak"
                  placeholder="Naam van de taak"
                  required
                />
                <Button type="submit">Toevoegen</Button>
              </form>
            </details>
          </div>
          <ul>
            {tasks.map((t) => (
              <li key={t.id} className="module-task" data-kind={t.kind}>
                <p className="module-task__date">
                  <span className="type-body-strong">{t.day}</span>
                  <span className="type-small">{t.month}</span>
                </p>
                <div className="module-task__info">
                  <p className="type-body-strong module-task__title">
                    {t.title}
                  </p>
                  <p className="type-small module-tasks__meta">{t.detail}</p>
                </div>
                <p className="type-small-medium module-task__due">{t.due}</p>
                {t.kind !== 'done' && (
                  <IconButton
                    variant={timer.isActive(t.title) ? 'primary' : 'soft'}
                    icon={timer.isActive(t.title) ? 'pause' : 'start'}
                    label={`${timer.isActive(t.title) ? 'Pauzeer' : 'Start'} timer voor ${t.title}`}
                    onClick={() => timer.play(t.title, name)}
                  />
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
