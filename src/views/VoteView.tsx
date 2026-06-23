import { useEffect, useState } from 'react'
import { castVote, getPoll } from '../api/polls'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { InlineAlert } from '../components/ui/InlineAlert'
import { StatusBlock } from '../components/ui/StatusBlock'
import type { Poll } from '../types/poll'
import { getErrorMessage } from '../utils/apiError'

type VoteViewProps = {
  onNavigate: (path: string) => void
  pollId: string
}

function votedStorageKey(pollId: string) {
  return 'hubblr-poll-voted:' + pollId
}

export function VoteView({ onNavigate, pollId }: VoteViewProps) {
  const [poll, setPoll] = useState<Poll | null>(null)
  const [selectedOptionId, setSelectedOptionId] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasVoted] = useState(() => window.localStorage.getItem(votedStorageKey(pollId)) === 'true')

  useEffect(() => {
    let isMounted = true

    getPoll(pollId)
      .then((nextPoll) => {
        if (isMounted) {
          setPoll(nextPoll)
        }
      })
      .catch((caughtError) => {
        if (isMounted) {
          setError(getErrorMessage(caughtError))
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [pollId])

  const submitVote = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await castVote(pollId, { poll_option_id: selectedOptionId })
      window.localStorage.setItem(votedStorageKey(pollId), 'true')
      onNavigate('/poll/' + pollId + '/results')
    } catch (caughtError) {
      setError(getErrorMessage(caughtError))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return <StatusBlock message="Loading the poll from the API." title="Loading poll" />
  }

  if (error && !poll) {
    return (
      <StatusBlock
        action={<Button onClick={() => onNavigate('/')}>Create poll</Button>}
        message={error}
        title="Poll unavailable"
      />
    )
  }

  if (!poll) {
    return null
  }

  if (hasVoted) {
    return (
      <StatusBlock
        action={
          <Button onClick={() => onNavigate('/poll/' + pollId + '/results')}>
            View results
          </Button>
        }
        message="This browser has already voted on this poll."
        title={poll.question}
      />
    )
  }

  return (
    <div className="hero-grid">
      <section className="hero-copy">
        <p className="eyebrow">Cast your vote</p>
        <h1>{poll.question}</h1>
        <p className="lede">
          Choose one option. After voting, you will move straight to the live results.
        </p>
      </section>

      <Card>
        <form className="stack" onSubmit={submitVote}>
          <div className="choice-list">
            {poll.options.map((option) => (
              <label className="choice" key={option.id}>
                <input
                  checked={selectedOptionId === option.id}
                  name="pollOption"
                  onChange={() => setSelectedOptionId(option.id)}
                  required
                  type="radio"
                />
                <span>{option.text}</span>
              </label>
            ))}
          </div>

          {error ? <InlineAlert tone="error">{error}</InlineAlert> : null}

          <div className="actions">
            <Button disabled={!selectedOptionId || isSubmitting} type="submit">
              {isSubmitting ? 'Submitting...' : 'Submit vote'}
            </Button>
            <Button
              onClick={() => onNavigate('/poll/' + pollId + '/results')}
              variant="secondary"
            >
              Results
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
