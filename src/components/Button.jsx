const Button = ({ children, type = 'button', variant = 'primary', disabled, ...props }) => {
  const className = [`button`, variant === 'secondary' ? 'button-secondary' : ''].join(' ').trim()
  return (
    <button type={type} className={className} disabled={disabled} {...props}>
      {children}
    </button>
  )
}

export default Button
