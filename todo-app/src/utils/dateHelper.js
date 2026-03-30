// returns "Today", "Yesterday", or a date like "Mar 5"
export function getDateLabel(timestamp) {
  const now = new Date()
  const created = new Date(timestamp)

  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)

  if (created.toDateString() === now.toDateString()) return 'Today'
  if (created.toDateString() === yesterday.toDateString()) return 'Yesterday'

  return created.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
