import { useRoute } from './hooks/useRoute'
import Styleguide from './pages/Styleguide'

function App() {
  const route = useRoute()

  if (route === 'styleguide') return <Styleguide />

  return (
    <main>
      <h1 className="type-h1">Dashboard</h1>
      <a href="#/styleguide">Styleguide</a>
    </main>
  )
}

export default App
