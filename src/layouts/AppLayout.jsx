import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Button from '../components/Button'

const AppLayout = () => {
  const logout = useAuthStore((state) => state.logout)
  const loading = useAuthStore((state) => state.loading)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="page-shell">
      <header className="header container">
        <div className="brand">
          <span className="brand-title">AlMadar Bank</span>
          <span className="brand-subtitle">E-Banking Platform</span>
        </div>
        <nav className="nav-links">
          <Link to="/">Accounts</Link>
          <Link to="/transfer">Transfer</Link>
          <Button onClick={handleLogout} disabled={loading} variant="secondary">
            Logout
          </Button>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
