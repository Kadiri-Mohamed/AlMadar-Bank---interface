import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import { useAccountsStore } from './store/accountsStore'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './layouts/AppLayout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import AccountDetailPage from './pages/AccountDetailPage'
import TransferPage from './pages/TransferPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const resetAuth = useAuthStore((state) => state.resetAuth)
  const resetAccounts = useAccountsStore((state) => state.reset)

  useEffect(() => {
    const handleAuthExpired = () => {
      resetAuth()
      resetAccounts()
    }

    window.addEventListener('auth:expired', handleAuthExpired)
    return () => window.removeEventListener('auth:expired', handleAuthExpired)
  }, [resetAuth, resetAccounts])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="accounts/:accountId" element={<AccountDetailPage />} />
            <Route path="transfer" element={<TransferPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
