const InputField = ({ label, id, type = 'text', value, onChange, error, hint, options, ...props }) => {
  return (
    <div className="input-field">
      {label ? <label htmlFor={id}>{label}</label> : null}
      {options ? (
        <select id={id} value={value} onChange={onChange} {...props}>
          <option value="">Select account</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input id={id} type={type} value={value} onChange={onChange} {...props} />
      )}
      {hint ? <p className="input-hint">{hint}</p> : null}
      {error ? <p className="alert alert--danger">{error}</p> : null}
    </div>
  )
}

export default InputField
