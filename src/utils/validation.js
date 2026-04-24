export const required = (value) => {
  return value != null && String(value).trim().length > 0
}

export const positiveAmount = (value) => {
  const amount = Number(value)
  return Number.isFinite(amount) && amount > 0
}

export const differentValues = (source, destination) => {
  return source && destination && source !== destination
}
