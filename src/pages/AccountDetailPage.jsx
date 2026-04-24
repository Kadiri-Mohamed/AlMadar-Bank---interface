import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAccountsStore } from '../store/accountsStore'
import Loader from '../components/Loader'
import Alert from '../components/Alert'
import StatusBadge from '../components/StatusBadge'

const AccountDetailPage = () => {
  const { accountId } = useParams()
  const fetchTransactions = useAccountsStore((state) => state.fetchTransactions)
  const accounts = useAccountsStore((state) => state.accounts)
  const transactions = useAccountsStore((state) => state.transactions)
  const loading = useAccountsStore((state) => state.loading)
  const error = useAccountsStore((state) => state.error)

  const account = accounts.find((a) => String(a.id) === String(accountId))

  useEffect(() => {
    if (accountId) fetchTransactions(accountId)
  }, [accountId, fetchTransactions])

  return (
    <div>
      <h1 className="page-title">Account Details</h1>
      {account ? (
        <div className="card panel-grid">
          <div>
            <strong>Type:</strong> {account.type}
          </div>
          <div>
            <strong>Balance:</strong> {account.balance}
          </div>
          <div>
            <strong>Status:</strong> <StatusBadge value={account.status} />
          </div>
        </div>
      ) : (
        <Alert>Account not found.</Alert>
      )}
      <h2 className="section-header">Transaction History</h2>
      {loading && <Loader label="Loading transactions..." />}
      {error && <Alert>{error}</Alert>}
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{tx.date}</td>
                <td>{tx.description}</td>
                <td>{tx.amount}</td>
                <td><StatusBadge value={tx.status} /></td>
              </tr>
            ))}
            {!transactions.length && !loading && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center' }}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AccountDetailPage
