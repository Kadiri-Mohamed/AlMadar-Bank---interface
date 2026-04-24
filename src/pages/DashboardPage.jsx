import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAccountsStore } from '../store/accountsStore'
import Loader from '../components/Loader'
import Alert from '../components/Alert'
import StatusBadge from '../components/StatusBadge'

const DashboardPage = () => {
  const fetchAccounts = useAccountsStore((state) => state.fetchAccounts)
  const accounts = useAccountsStore((state) => state.accounts)
  const loading = useAccountsStore((state) => state.loading)
  const error = useAccountsStore((state) => state.error)

  useEffect(() => {
    fetchAccounts()
  }, [fetchAccounts])

  return (
    <div>
      <h1 className="page-title">Accounts</h1>
      {loading && <Loader label="Loading accounts..." />}
      {error && <Alert>{error}</Alert>}
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Balance</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.id}>
                <td>{acc.type}</td>
                <td>{acc.balance}</td>
                <td><StatusBadge value={acc.status} /></td>
                <td>
                  <Link to={`/accounts/${acc.id}`} className="button button-link">
                    Details
                  </Link>
                </td>
              </tr>
            ))}
            {!accounts.length && !loading && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center' }}>
                  No accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DashboardPage
