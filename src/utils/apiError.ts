import { ApiError } from '../api/polls'

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const firstValidationMessage = Object.values(error.errors).flat()[0]

    return firstValidationMessage ?? error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Something went wrong. Please try again.'
}
