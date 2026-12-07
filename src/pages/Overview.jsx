import Calendar from '../components/Calendar'
import Icon from '../components/Icon'
import ModuleCard from '../components/ModuleCard'
import StudyChart from '../components/StudyChart'
import {
  dashboardModules,
  calendarMarks,
  periods,
  today,
} from '../data/dashboard'
import './Overview.css'

export default function Overview() {
  const behind = dashboardModules.filter((m) => m.status === 'behind').length

  return (
    <div className="overview">
      <div className="overview__grid">
        <StudyChart periods={periods} />

        <section className="panel agenda" aria-label="Kalender">
          <Calendar today={today} marks={calendarMarks} />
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
                <ModuleCard {...m} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
