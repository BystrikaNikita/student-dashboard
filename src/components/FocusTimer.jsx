import { useId, useState } from 'react'
import { formatClock } from '../utils/format'
import Button from './Button'
import './FocusTimer.css'

/**
 * Timer hero on the module page. Shows the app timer when it runs for this
 * module, otherwise it offers to start one. `tasks` are the open tasks, most
 * urgent first.
 */
export default function FocusTimer({ module, tasks, timer }) {
  const id = useId()
  const isMine = timer.module === module
  const [picked, setPicked] = useState(
    isMine ? timer.task : (tasks[0]?.title ?? module),
  )
  const isCurrent = isMine && timer.task === picked
  const seconds = isCurrent ? timer.seconds : 0
  const isRunning = isCurrent && timer.isRunning
  const isPaused = isCurrent && !timer.isRunning && seconds > 0
  const suggested = tasks.find((t) => t.title === picked) === tasks[0]
  const options = tasks.some((t) => t.title === picked)
    ? tasks.map((t) => t.title)
    : [picked, ...tasks.map((t) => t.title)]

  const primary = () => {
    if (isRunning || isPaused) timer.toggle()
    else timer.start(picked, module)
  }

  return (
    <section className="focus-timer" aria-labelledby={`${id}-title`}>
      <div className="focus-timer__header">
        <h2 id={`${id}-title`} className="type-label focus-timer__soft">
          Timer
        </h2>
        <p className="focus-timer__chip type-small-medium" data-on={isRunning}>
          {isRunning
            ? `Loopt · ${timer.session}e sessie vandaag`
            : isPaused
              ? 'Gepauzeerd'
              : 'Niet gestart'}
        </p>
        <p className="type-small focus-timer__soft focus-timer__note">
          Elke sessie telt mee in Statistiek
        </p>
      </div>

      <div className="focus-timer__pick">
        <label className="focus-timer__select type-body">
          <span className="focus-timer__soft">Ik werk aan:</span>
          <select
            className="type-body-strong"
            value={picked}
            onChange={(e) => setPicked(e.target.value)}
          >
            {options.map((title) => (
              <option key={title}>{title}</option>
            ))}
          </select>
        </label>
        {suggested && tasks[0] && (
          <p className="type-small-medium focus-timer__soft">
            Voorgesteld: meest dringend · {tasks[0].due}
          </p>
        )}
      </div>

      <p className="type-timer focus-timer__time">
        <time>{formatClock(seconds)}</time>
      </p>

      <div className="focus-timer__actions">
        <Button icon={isRunning ? 'pause' : 'start'} onClick={primary}>
          {isRunning ? 'Pauze' : isPaused ? 'Hervat' : 'Start timer'}
        </Button>
        <button
          type="button"
          className="focus-timer__stop type-body-strong"
          disabled={!seconds}
          commandfor="next-tasks"
          command="show-modal"
          onClick={timer.stop}
        >
          Stop en opslaan
        </button>
        <p
          className="type-small focus-timer__soft focus-timer__note"
          role="status"
        >
          {isCurrent && seconds ? `Gestart om ${timer.startedAt}` : ''}
        </p>
      </div>
    </section>
  )
}
