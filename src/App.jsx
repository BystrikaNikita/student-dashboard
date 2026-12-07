import { useEffect, useState } from 'react'
import NextTasks from './components/NextTasks'
import Notifications from './components/Notifications'
import ProfileMenu from './components/ProfileMenu'
import Search from './components/Search'
import Sidebar from './components/Sidebar'
import IconButton from './components/IconButton'
import ThemeToggle from './components/ThemeToggle'
import Timer from './components/Timer'
import YearCard from './components/YearCard'
import { moduleDetails } from './data/moduleDetails'
import { activeTimer, years, navigation } from './data/modules'
import { dashboardModules } from './data/dashboard'
import {
  user,
  notifications,
  recentSearches,
  quickLinks,
  searchIndex,
} from './data/topbar'
import { studyBlocks, unplannedTasks } from './data/calendar'
import { ranges, studyWeeks } from './data/statistics'
import { useRoute } from './hooks/useRoute'
import { useTimer } from './hooks/useTimer'
import CalendarPage from './pages/CalendarPage'
import ModulePage from './pages/ModulePage'
import Overview from './pages/Overview'
import StatisticsPage from './pages/StatisticsPage'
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

const PAGE_TITLES = {
  overview: 'Overzicht',
  modules: 'Modules',
  calendar: 'Kalender',
  statistics: 'Statistiek',
}

function App() {
  const route = useRoute()
  const timer = useTimer(activeTimer)
  const [doneItems, setDoneItems] = useState({})
  const [ownTasks, setOwnTasks] = useState({})
  const [rangeId, setRangeId] = useState(ranges[0].id)
  const [blocks, setBlocks] = useState(studyBlocks)
  const [unplanned, setUnplanned] = useState(unplannedTasks)

  // Every page gets its own tab title (WCAG 2.4.2)
  useEffect(() => {
    const [page, slug] = route.split('/')
    const name =
      moduleDetails[slug]?.name ?? PAGE_TITLES[page] ?? PAGE_TITLES.overview
    document.title = `${name} · Studieplan`
  }, [route])

  if (route === 'styleguide') return <Styleguide />

  const [section, slug] = route.split('/')
  const active = section in HEADINGS ? section : 'overview'
  const details = active === 'modules' ? moduleDetails[slug] : undefined
  const heading = details
    ? {
        eyebrow: (
          <>
            <a href="/modules">Modules</a> / Jaar {details.year}
          </>
        ),
        title: details.name,
      }
    : HEADINGS[active]
  const shownWeeks = studyWeeks.slice(
    -ranges.find((r) => r.id === rangeId).weeks,
  )
  const eyebrow =
    active === 'statistics'
      ? `Semester 1 · week ${[...new Set([shownWeeks[0].week, shownWeeks.at(-1).week])].join(' – ')}`
      : heading.eyebrow

  return (
    <div className="app">
      <Sidebar items={navigation} active={active} />
      <NextTasks timer={timer} />

      <div className="app__content">
        <header className="app__topbar">
          <div className="app__heading">
            {details && (
              <IconButton
                variant="soft"
                icon="chevron-left"
                label="Terug naar modules"
                onClick={() => window.location.assign('/modules')}
              />
            )}
            <div className="app__header">
              <p className="type-small app__eyebrow">{eyebrow}</p>
              <h1 className="type-h1">{heading.title}</h1>
            </div>
          </div>
          <div className="app__top-actions">
            {active === 'statistics' && (
              <select
                className="app__range type-small-medium"
                aria-label="Periode"
                value={rangeId}
                onChange={(e) => setRangeId(e.target.value)}
              >
                {ranges.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            )}
            <Timer timer={timer} />
            <Search
              index={searchIndex}
              recent={recentSearches}
              quickLinks={quickLinks}
              modules={dashboardModules.slice(0, 3)}
            />
            <ThemeToggle />
            <Notifications items={notifications} />
            <ProfileMenu user={user} onLogout={() => {}} />
          </div>
        </header>

        <main className="app__main">
          {active === 'overview' && <Overview timer={timer} />}

          {details && (
            <ModulePage
              key={slug}
              details={details}
              timer={timer}
              doneItems={doneItems}
              onToggleItem={(id, done) =>
                setDoneItems((map) => ({ ...map, [id]: done }))
              }
              ownTasks={ownTasks[slug] ?? []}
              onAddTask={(task) =>
                setOwnTasks((map) => ({
                  ...map,
                  [slug]: [...(map[slug] ?? []), task],
                }))
              }
            />
          )}

          {active === 'modules' && !details && (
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

          {active === 'statistics' && <StatisticsPage rangeId={rangeId} />}

          <a className="app__link type-small-medium" href="/styleguide">
            Bekijk de style guide
          </a>
        </main>

        <p id="no-page" popover="auto" className="demo-notice type-body">
          Dit is een demo: deze pagina bestaat niet.
        </p>
      </div>
    </div>
  )
}

export default App
