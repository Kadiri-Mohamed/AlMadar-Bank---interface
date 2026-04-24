const Alert = ({ children, type = 'danger' }) => {
  return <div className={['alert', type === 'success' ? 'alert--success' : 'alert--danger'].join(' ')}>{children}</div>
}

export default Alert
