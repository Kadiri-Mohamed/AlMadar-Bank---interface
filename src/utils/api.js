export const parseApiError = (error) => {
  if (!error) {
    return 'Unexpected error occurred.'
  }

  if (error.response?.data) {
    const payload = error.response.data
    if (payload.message) {
      return payload.message
    }

    if (payload.errors) {
      const messages = Object.values(payload.errors).flat()
      return messages.join(' ') || 'Validation failed.'
    }
  }

  return error.message || 'Unexpected error occurred.'
}
