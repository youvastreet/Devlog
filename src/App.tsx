import Header from './components/Header'

const sessions = [
  {id: 1, title: 'Create a component'},
  {id: 2, title: 'Use props'},
  {id: 3, title: 'Display a list'}
]

function App() {
  return (
    <main>
      <Header subtitle="My learning journal" title="Devlog" />
      <ul>
        {sessions.map((session) =>
          <li key={session.id}>{session.title}</li>
        )}
      </ul>
    </main>
  )
}

export default App