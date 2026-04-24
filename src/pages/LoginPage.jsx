import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import InputField from '../components/InputField'
import Button from '../components/Button'
import Loader from '../components/Loader'
import Alert from '../components/Alert'

const LoginPage = () => {
  const login = useAuthStore((state) => state.login)
  const loading = useAuthStore((state) => state.loading)
  const error = useAuthStore((state) => state.error)
  const [form, setForm] = useState({ email: '', password: '' })
  const [formError, setFormError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setFormError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setFormError('Email and password are required.')
      return
    }
    try {
      await login(form)
      const redirectTo = location.state?.from?.pathname || '/'
      navigate(redirectTo, { replace: true })
    } catch {}
  }

  return (
    <div className="container" style={{ maxWidth: 400, margin: '0 auto' }}>
      <form className="form-card form-grid" onSubmit={handleSubmit} autoComplete="off">
        <h1 className="page-title">Sign in</h1>
        {formError && <Alert>{formError}</Alert>}
        {error && <Alert>{error}</Alert>}
        <InputField
          id="email"
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          disabled={loading}
        />
        <InputField
          id="password"
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          disabled={loading}
        />
        <div className="button-row">
          <Button type="submit" disabled={loading}>
            {loading ? <Loader label="Signing in..." /> : 'Login'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default LoginPage
