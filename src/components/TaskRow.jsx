import Icon from './Icon'
import IconButton from './IconButton'
import './TodoList.css'

/** One task with date tile and start button (to do list and timer panel). */
export default function TaskRow({ task, isActive = false, onStart }) {
  return (
    <li className="task" data-kind={task.kind}>
      <p className="task__date">
        <span className="type-body-strong">{task.day}</span>
        <span className="type-small">{task.month}</span>
      </p>
      <div className="task__info">
        <p className="type-body-strong">{task.title}</p>
        <p className="type-small task__sub">{task.sub}</p>
        <p className="type-small-medium task__duration">
          <Icon name="clock" size={16} />
          {task.duration}
        </p>
      </div>
      <IconButton
        variant={isActive ? 'primary' : 'soft'}
        icon={isActive ? 'pause' : 'start'}
        label={`${isActive ? 'Pauzeer' : 'Start'} timer voor ${task.title}`}
        onClick={onStart}
      />
    </li>
  )
}
