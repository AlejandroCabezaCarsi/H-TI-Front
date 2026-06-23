export type PollOption = {
  id: string
  text: string
}

export type Poll = {
  id: string
  question: string
  options: PollOption[]
}

export type PollResultOption = PollOption & {
  votes_count: number
  percentage: number
}

export type PollResults = {
  id: string
  question: string
  total_votes: number
  options: PollResultOption[]
}

export type CreatePollPayload = {
  question: string
  options: string[]
}

export type CastVotePayload = {
  poll_option_id: string
}
