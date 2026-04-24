const Loader = ({ label = 'Loading...' }) => (
  <div className="loader" aria-live="polite">
    <span className="spinner" aria-hidden="true" />
    <span>{label}</span>
  </div>
)

export default Loader
