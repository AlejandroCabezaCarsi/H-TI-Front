import type {
  CastVotePayload,
  CreatePollPayload,
  Poll,
  PollResults,
} from '../types/poll'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? 'http://127.0.0.1:8000'

type ApiEnvelope<T> = {
  data: T
}

type ApiErrorBody = {
  message?: string
  errors?: Record<string, string[]>
}

export class ApiError extends Error {
  readonly status: number

  readonly errors: Record<string, string[]>

  constructor(
    message: string,
    status: number,
    errors: Record<string, string[]> = {},
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

export async function createPoll(payload: CreatePollPayload): Promise<Poll> {
  return request<Poll>('/api/polls', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function getPoll(pollId: string): Promise<Poll> {
  return request<Poll>(`/api/polls/${pollId}`)
}

export async function castVote(
  pollId: string,
  payload: CastVotePayload,
): Promise<PollResults> {
  return request<PollResults>(`/api/polls/${pollId}/votes`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function getPollResults(pollId: string): Promise<PollResults> {
  return request<PollResults>(`/api/polls/${pollId}/results`)
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const body = (await parseJson(response)) as ApiEnvelope<T> | ApiErrorBody

  if (!response.ok) {
    const errorBody = body as ApiErrorBody

    throw new ApiError(
      errorBody.message ?? 'Something went wrong. Please try again.',
      response.status,
      errorBody.errors ?? {},
    )
  }

  return (body as ApiEnvelope<T>).data
}

async function parseJson(response: Response): Promise<unknown> {
  const text = await response.text()

  if (!text) {
    return {}
  }

  try {
    return JSON.parse(text)
  } catch {
    throw new ApiError('The API returned an invalid response.', response.status)
  }
}
