import { useCallback, useEffect, useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import { CreatePollView } from './views/CreatePollView'
import { ResultsView } from './views/ResultsView'
import { VoteView } from './views/VoteView'
import './App.css'

type Route =
  | { name: 'create' }
  | { name: 'vote'; pollId: string }
  | { name: 'results'; pollId: string }

function parseRoute(pathname: string): Route {
  const resultsMatch = pathname.match(/^\/poll\/([^/]+)\/results\/?$/)

  if (resultsMatch?.[1]) {
    return { name: 'results', pollId: decodeURIComponent(resultsMatch[1]) }
  }

  const voteMatch = pathname.match(/^\/poll\/([^/]+)\/?$/)

  if (voteMatch?.[1]) {
    return { name: 'vote', pollId: decodeURIComponent(voteMatch[1]) }
  }

  return { name: 'create' }
}

function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.pathname))

  const navigate = useCallback((path: string) => {
    window.history.pushState({}, '', path)
    setRoute(parseRoute(path))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const handlePopState = () => setRoute(parseRoute(window.location.pathname))

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return (
    <AppShell onCreatePoll={() => navigate('/')}>
      {route.name === 'create' ? <CreatePollView onNavigate={navigate} /> : null}
      {route.name === 'vote' ? (
        <VoteView pollId={route.pollId} onNavigate={navigate} />
      ) : null}
      {route.name === 'results' ? (
        <ResultsView pollId={route.pollId} onNavigate={navigate} />
      ) : null}
    </AppShell>
  )
}

export default App
