export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString()
}

export function scoreLabel(score) {
  if (typeof score !== 'number') return 'n/a'
  return score.toFixed(4)
}
