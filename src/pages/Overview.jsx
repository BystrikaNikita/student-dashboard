import Calendar from '../components/Calendar'
import Icon from '../components/Icon'
import ModuleCard from '../components/ModuleCard'
import NextStep from '../components/NextStep'
import StudyChart from '../components/StudyChart'
import TodoList from '../components/TodoList'
import {
  dashboardModules,
  calendarMarks,
  periods,
  tasks,
  today,
  nextStep,
} from '../data/dashboard'
import './Overview.css'

export default function Overview({ timer }) {
  const behind = dashboardModules.filter((m) => m.status === 'behind').length

  return (
    <div className="overview">
      <div className="overview__grid">
        <NextStep {...nextStep} onStart={timer.start} />
        <StudyChart periods={periods} />

        <section className="panel agenda" aria-label="Kalender en taken">
          <Calendar today={today} marks={calendarMarks} />
          <TodoList tasks={tasks} timer={timer} />
        </section>

        <section className="panel modules" aria-labelledby="modules-title">
          <div className="panel__header">
            <h2 id="modules-title" className="type-h2">
              Mijn modules
            </h2>
            <p className="type-small modules__meta">
              30 sp dit jaar · {behind} lopen achter
            </p>
            <a className="modules__link type-small-medium" href="#/modules">
              Alle modules <Icon name="arrow" size={16} />
            </a>
          </div>
          <ul className="modules__grid">
            {dashboardModules.map((m) => (
              <li key={m.module}>
                <ModuleCard {...m} timer={timer} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
