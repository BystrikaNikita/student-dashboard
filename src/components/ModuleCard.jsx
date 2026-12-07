import { slugify } from '../utils/format'
import Icon from './Icon'
import IconButton from './IconButton'
import ModuleCover from './ModuleCover'
import './ModuleCard.css'

const ALMOST_DONE = 90

const STATUS = {
  behind: { label: 'Loopt achter', icon: 'warning' },
  'on-track': { label: 'Op schema' },
  'almost-done': { label: 'Bijna klaar', icon: 'check' },
}

/**
 * Module card 2.0. The whole card is clickable through the title link (stretched
 * link); the start button is separate from that link, as in the design.
 * Status sits next to the percentage and is never shown by colour alone: icon
 * shape (warning / check) plus text for screen readers and as a tooltip.
 * `compact` (search dialog) leaves out the cover and the next task.
 */
export default function ModuleCard({
  module,
  name,
  type,
  status = 'on-track',
  percent,
  task,
  href = `/modules/${slugify(name)}`,
  timer,
  compact = false,
  linkProps,
}) {
  const isActive = timer?.isActive(task.title) ?? false
  const state =
    status === 'on-track' && percent >= ALMOST_DONE ? 'almost-done' : status
  const { label, icon } = STATUS[state]

  return (
    <article className={`module-card module-card--${state}`}>
      {!compact && <ModuleCover module={module} />}

      <div className="module-card__title">
        <h3 className="type-h2">
          <a {...linkProps} className="module-card__link" href={href}>
            {name}
          </a>
        </h3>
        <p className="module-card__type type-small">{type}</p>
      </div>

      <div className="module-card__progress">
        <progress value={percent} max="100" aria-label={`Voortgang ${name}`} />
        <p className="module-card__percent type-small-medium" title={label}>
          {icon && <Icon name={icon} size={16} />}
          <span className="visually-hidden">{label}: </span>
          {percent}%
        </p>
      </div>

      {!compact && (
        <>
          <hr className="module-card__divider" />

          <div className="module-card__task">
            <div className="module-card__task-text">
              <p className="module-card__label type-label">Volgende taak</p>
              <p className="type-body-strong">{task.title}</p>
              <p
                className={`type-small module-card__date${task.isOverdue ? ' module-card__date--overdue' : ''}`}
              >
                {task.date}
              </p>
            </div>
            <IconButton
              variant={isActive ? 'primary' : 'soft'}
              icon={isActive ? 'pause' : 'start'}
              label={`${isActive ? 'Pauzeer' : 'Start'} timer voor ${task.title}`}
              onClick={() => timer?.play(task.title, name)}
            />
          </div>
        </>
      )}
    </article>
  )
}
