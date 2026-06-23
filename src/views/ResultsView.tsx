import { useCallback, useEffect, useState } from 'react'
import { getPollResults } from '../api/polls'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { InlineAlert } from '../components/ui/InlineAlert'
import { ProgressBar } from '../components/ui/ProgressBar'
import { StatusBlock } from '../components/ui/StatusBlock'
import type { PollResults } from '../types/poll'
import { getErrorMessage } from '../utils/apiError'

type ResultsViewProps = {
  onNavigate: (path: string) => void
  pollId: string
}

export function ResultsView({ onNavigate, pollId }: ResultsViewProps) {
  const [results, setResults] = useState<PollResults | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  const loadResults = useCallback(
    async (silent = false) => {
      try {
        const nextResults = await getPollResults(pollId)
        setResults(nextResults)
        setError('')
      } catch (caughtError) {
        setError(getErrorMessage(caughtError))
      } finally {
        if (!silent) {
          setIsLoading(false)
        }
      }
    },
    [pollId],
  )

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadResults()
    }, 0)

    const intervalId = window.setInterval(() => {
      void loadResults(true)
    }, 2500)

    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [loadResults])

  const copyVoteLink = async () => {
    await navigator.clipboard?.writeText(window.location.origin + '/poll/' + pollId)
    setCopied(true)
  }

  if (isLoading && !results) {
    return <StatusBlock message="Fetching the latest vote counts." title="Loading results" />
  }

  if (error && !results) {
    return (
      <StatusBlock
        action={<Button onClick={() => onNavigate('/')}>Create poll</Button>}
        message={error}
        title="Results unavailable"
      />
    )
  }

  if (!results) {
    return null
  }

  return (
    <div className="hero-grid">
      <section className="hero-copy">
        <p className="eyebrow">Live results</p>
        <h1>{results.question}</h1>
        <p className="lede">
          Results refresh every few seconds from the backend, keeping the frontend simple.
        </p>
      </section>

      <Card className="stack">
        {error ? <InlineAlert tone="error">{error}</InlineAlert> : null}

        <div className="stats-grid">
          <div className="stat">
            <strong>{results.total_votes}</strong>
            <span>{results.total_votes === 1 ? 'vote' : 'votes'}</span>
          </div>
          <div className="stat">
            <strong>{results.options.length}</strong>
            <span>options</span>
          </div>
          <div className="stat">
            <strong>2.5s</strong>
            <span>refresh</span>
          </div>
        </div>

        <div className="results-list">
          {results.options.map((option) => (
            <ProgressBar
              key={option.id}
              label={option.text}
              percentage={option.percentage}
              votes={option.votes_count}
            />
          ))}
        </div>

        {copied ? <InlineAlert tone="success">Voting link copied.</InlineAlert> : null}

        <div className="actions">
          <Button onClick={() => onNavigate('/poll/' + pollId)} variant="secondary">
            Vote
          </Button>
          <Button onClick={copyVoteLink}>Copy voting link</Button>
          <Button onClick={() => onNavigate('/')} variant="ghost">
            New poll
          </Button>
        </div>
      </Card>
    </div>
  )
}
