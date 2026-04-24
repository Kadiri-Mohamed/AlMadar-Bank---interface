const StatusBadge = ({ value }) => {
  const normalized = String(value || '').toLowerCase()
  const className = [`status-badge`, normalized].join(' ')
  return <span className={className}>{String(value || '').toUpperCase()}</span>
}

export default StatusBadge
