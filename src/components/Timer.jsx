import { flushSync } from 'react-dom'
import { tasks } from '../data/dashboard'
import { formatClock, slugify } from '../utils/format'
import Icon from './Icon'
import TaskRow from './TaskRow'
import './Timer.css'

/**
 * Timer (top bar). Hover or focus on the button shows the panel — pure CSS
 * (:hover / :focus-within), so it also opens with the keyboard.
 * The panel has two states: pick a task, or the running (paused) timer.
 * `timer` comes from useTimer.
 */
export default function Timer({ timer }) {
  const { task, module, isRunning, seconds, toggle, stop } = timer
  const time = formatClock(seconds)
  const isIdle = !isRunning && seconds === 0
  const state = isRunning ? 'loopt' : 'gepauzeerd'

  // Buttons that disappear with the state change hand their focus on, so the
  // panel stays open for keyboard users.
  const startTask = (e, t) => {
    const panel = e.currentTarget.closest('.js-timer-panel')
    flushSync(() => timer.start(t.title, t.module))
    panel.querySelector('.js-timer-toggle').focus()
  }

  const stopTimer = (e) => {
    e.currentTarget
      .closest('.js-timer')
      .querySelector('.js-timer-button')
      .focus()
    stop()
  }

  return (
    <div className="timer js-timer">
      <button
        type="button"
        className="timer__button js-timer-button type-body-strong"
        aria-label={
          isIdle ? 'Timer: taak starten' : `Timer ${state}: ${time}. ${task}`
        }
      >
        <Icon name={isRunning ? 'pause' : 'start'} size={16} />
        <time>{time}</time>
      </button>

      <div className="timer__wrap">
        <div
          className="timer__panel js-timer-panel"
          role="group"
          aria-label="Timer"
        >
          {isIdle ? (
            <>
              <div>
                <p className="type-label timer__soft">Taak starten</p>
                <h2 className="type-body-strong">Waar werk je aan?</h2>
              </div>
              <ul className="timer__tasks">
                {tasks.map((t) => (
                  <TaskRow
                    key={t.id}
                    task={t}
                    onStart={(e) => startTask(e, t)}
                  />
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="type-label timer__soft">Timer · {state}</p>
              <a
                className="timer__link type-small-medium timer__soft"
                href={`#/modules/${slugify(module)}`}
              >
                {module}
                <Icon name="chevron-right" size={16} />
              </a>
              <p className="type-body-strong">{task}</p>
              <p className="type-h1 timer__time">{time}</p>

              <div className="timer__actions">
                <button
                  type="button"
                  className="timer__action timer__action--primary js-timer-toggle type-small-medium"
                  onClick={toggle}
                >
                  <Icon name={isRunning ? 'pause' : 'start'} size={16} />
                  {isRunning ? 'Pauze' : 'Hervat'}
                </button>
                <button
                  type="button"
                  className="timer__action timer__action--light type-small-medium"
                  commandfor="next-tasks"
                  command="show-modal"
                  onClick={stopTimer}
                >
                  Stop en opslaan
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
