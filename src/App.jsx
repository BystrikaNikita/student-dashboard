import { useState } from 'react'
import NextTasks from './components/NextTasks'
import Notifications from './components/Notifications'
import ProfileMenu from './components/ProfileMenu'
import Search from './components/Search'
import Sidebar from './components/Sidebar'
import ThemeToggle from './components/ThemeToggle'
import Timer from './components/Timer'
import YearCard from './components/YearCard'
import { activeTimer, years, navigation } from './data/modules'
import {
  user,
  notifications,
  recentSearches,
  quickLinks,
  searchIndex,
  searchModules,
} from './data/topbar'
import { studyBlocks, unplannedTasks } from './data/calendar'
import { useRoute } from './hooks/useRoute'
import { useTimer } from './hooks/useTimer'
import CalendarPage from './pages/CalendarPage'
import Overview from './pages/Overview'
import Styleguide from './pages/Styleguide'
import './App.css'

const HEADINGS = {
  overview: {
    eyebrow: 'Dinsdag 17 november · week 10',
    title: (
      <>
        Hoi Nikita<span className="app__long">, dit is je week</span>
      </>
    ),
  },
  modules: {
    eyebrow: 'Bachelor MCT · 30 sp bezig dit academiejaar',
    title: 'Mijn modules',
  },
  calendar: {
    eyebrow: 'Week 10 · 16 – 22 november 2026',
    title: 'Kalender',
  },
  statistics: { title: 'Statistiek' },
}

function App() {
  const route = useRoute()
  const timer = useTimer(activeTimer)
  const [blocks, setBlocks] = useState(studyBlocks)
  const [unplanned, setUnplanned] = useState(unplannedTasks)

  if (route === 'styleguide') return <Styleguide />

  const [section] = route.split('/')
  const active = section in HEADINGS ? section : 'overview'
  const heading = HEADINGS[active]

  return (
    <div className="app">
      <Sidebar items={navigation} active={active} />
      <NextTasks timer={timer} />

      <div className="app__content">
        <header className="app__topbar">
          <div className="app__heading">
            <div className="app__header">
              <p className="type-small app__eyebrow">{heading.eyebrow}</p>
              <h1 className="type-h1">{heading.title}</h1>
            </div>
          </div>
          <div className="app__top-actions">
            <Timer timer={timer} />
            <Search
              index={searchIndex}
              recent={recentSearches}
              quickLinks={quickLinks}
              modules={searchModules}
            />
            <ThemeToggle />
            <Notifications items={notifications} />
            <ProfileMenu user={user} onLogout={() => {}} />
          </div>
        </header>

        <main className="app__main">
          {active === 'overview' && <Overview timer={timer} />}

          {active === 'modules' && (
            <section className="app__section" aria-label="Studiejaren">
              {years.map((year, i) => (
                <YearCard
                  key={year.year}
                  {...year}
                  defaultOpen={i === 0}
                  timer={timer}
                />
              ))}
            </section>
          )}

          {active === 'calendar' && (
            <CalendarPage
              blocks={blocks}
              onAddBlock={(block) => setBlocks((list) => [...list, block])}
              onRemoveBlock={(id) =>
                setBlocks((list) => list.filter((b) => b.id !== id))
              }
              unplanned={unplanned}
              setUnplanned={setUnplanned}
            />
          )}

          <a className="app__link type-small-medium" href="#/styleguide">
            Bekijk de style guide
          </a>
        </main>
      </div>
    </div>
  )
}

export default App
