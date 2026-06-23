import { useMemo, useState } from 'react'
import { createPoll } from '../api/polls'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Field } from '../components/ui/Field'
import { InlineAlert } from '../components/ui/InlineAlert'
import type { Poll } from '../types/poll'
import { getErrorMessage } from '../utils/apiError'

type CreatePollViewProps = {
  onNavigate: (path: string) => void
}

export function CreatePollView({ onNavigate }: CreatePollViewProps) {
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState(['', ''])
  const [createdPoll, setCreatedPoll] = useState<Poll | null>(null)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareUrl = useMemo(() => {
    if (!createdPoll) {
      return ''
    }

    return window.location.origin + '/poll/' + createdPoll.id
  }, [createdPoll])

  const updateOption = (index: number, value: string) => {
    setOptions((current) => current.map((option, optionIndex) => (optionIndex === index ? value : option)))
  }

  const addOption = () => {
    setOptions((current) => (current.length >= 5 ? current : [...current, '']))
  }

  const removeOption = (index: number) => {
    setOptions((current) => (current.length <= 2 ? current : current.filter((_, optionIndex) => optionIndex !== index)))
  }

  const copyShareUrl = async () => {
    if (!shareUrl) {
      return
    }

    await navigator.clipboard?.writeText(shareUrl)
    setCopied(true)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setCopied(false)
    setIsSubmitting(true)

    try {
      const poll = await createPoll({
        question: question.trim(),
        options: options.map((option) => option.trim()).filter(Boolean),
      })

      setCreatedPoll(poll)
    } catch (caughtError) {
      setError(getErrorMessage(caughtError))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="hero-grid">
      <section className="hero-copy">
        <p className="eyebrow">Live poll builder</p>
        <h1>Create a poll and share the link.</h1>
        <p className="lede">
          Build a question with 2-5 options, send the generated URL, and let the
          results update from the Laravel API.
        </p>
      </section>

      <Card className="stack" tone="accent">
        {createdPoll ? (
          <>
            <InlineAlert tone="success">Poll created. Share the voting link below.</InlineAlert>
            <h2>{createdPoll.question}</h2>
            <div className="share-box">
              <Field label="Voting link" readOnly value={shareUrl} />
              <Button onClick={copyShareUrl} variant="secondary">
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <div className="actions">
              <Button onClick={() => onNavigate('/poll/' + createdPoll.id)}>
                Open voting
              </Button>
              <Button
                onClick={() => onNavigate('/poll/' + createdPoll.id + '/results')}
                variant="secondary"
              >
                View results
              </Button>
            </div>
          </>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            <Field
              label="Question"
              maxLength={255}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Where should we have lunch?"
              required
              value={question}
            />

            {options.map((option, index) => (
              <div className="option-row" key={index}>
                <Field
                  label={'Option ' + (index + 1)}
                  maxLength={120}
                  onChange={(event) => updateOption(index, event.target.value)}
                  placeholder={index === 0 ? 'Pizza' : 'Sushi'}
                  required
                  value={option}
                />
                <Button
                  disabled={options.length <= 2}
                  onClick={() => removeOption(index)}
                  variant="danger"
                >
                  Remove
                </Button>
              </div>
            ))}

            {error ? <InlineAlert tone="error">{error}</InlineAlert> : null}

            <div className="actions">
              <Button disabled={options.length >= 5} onClick={addOption} variant="secondary">
                Add option
              </Button>
              <Button disabled={isSubmitting} type="submit">
                {isSubmitting ? 'Creating...' : 'Create poll'}
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  )
}
