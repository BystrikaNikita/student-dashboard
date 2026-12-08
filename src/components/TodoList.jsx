import TaskRow from './TaskRow'
import './TodoList.css'

const FILTERS = [
  { id: 'all', label: 'Alles' },
  { id: 'overdue', label: 'Te laat' },
  { id: 'resit', label: 'Herkansing' },
]

/**
 * To do & catch up. Filtering works without JavaScript: native radios, and
 * :has() in TodoList.css hides (animated) the tasks that do not match.
 */
export default function TodoList({ tasks, timer }) {
  const count = (id) =>
    id === 'all' ? tasks.length : tasks.filter((t) => t.kind === id).length

  return (
    <div className="todo">
      <h2 className="type-h2">
        Te doen &amp; inhalen{' '}
        <span className="todo__count type-small-medium">{tasks.length}</span>
      </h2>

      <fieldset className="todo__filters">
        <legend className="visually-hidden">Filter taken</legend>
        {FILTERS.map((f) => (
          <label key={f.id} className="filter type-small-medium">
            <input
              className="visually-hidden"
              type="radio"
              name="task-filter"
              value={f.id}
              defaultChecked={f.id === 'all'}
            />
            {f.label} <span className="filter__count">{count(f.id)}</span>
          </label>
        ))}
      </fieldset>

      <ul className="todo__list">
        {tasks.map((t) => (
          <TaskRow
            key={t.id}
            task={t}
            isActive={timer.isActive(t.title)}
            onStart={() => timer.play(t.title, t.module)}
          />
        ))}
      </ul>
    </div>
  )
}
