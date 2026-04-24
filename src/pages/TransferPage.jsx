import { useState } from 'react'
import { useAccountsStore } from '../store/accountsStore'
import { createTransfer } from '../api/transfersService'
import InputField from '../components/InputField'
import Button from '../components/Button'
import Loader from '../components/Loader'
import Alert from '../components/Alert'
import { required, positiveAmount, differentValues } from '../utils/validation'

const TransferPage = () => {
  const accounts = useAccountsStore((state) => state.accounts)
  const [form, setForm] = useState({ source: '', destination: '', amount: '' })
  const [formError, setFormError] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setFormError(null)
    setResult(null)
  }

  const validate = () => {
    if (!required(form.source) || !required(form.destination) || !required(form.amount)) {
      return 'All fields are required.'
    }
    if (!positiveAmount(form.amount)) {
      return 'Amount must be a positive number.'
    }
    if (!differentValues(form.source, form.destination)) {
      return 'Source and destination accounts must be different.'
    }
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const error = validate()
    if (error) {
      setFormError(error)
      return
    }
    setLoading(true)
    setFormError(null)
    setResult(null)
    try {
      const payload = {
        source_account_id: form.source,
        destination_account_id: form.destination,
        amount: Number(form.amount),
      }
      const response = await createTransfer(payload)
      setResult(response.data)
    } catch (error) {
      setFormError(error.response?.data?.message || 'Transfer failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 500, margin: '0 auto' }}>
      <form className="form-card form-grid" onSubmit={handleSubmit} autoComplete="off">
        <h1 className="page-title">Transfer</h1>
        {formError && <Alert>{formError}</Alert>}
        {result && (
          <Alert type={result.status === 'COMPLETED' ? 'success' : 'danger'}>
            Transfer {result.status}
          </Alert>
        )}
        <InputField
          id="source"
          label="Source Account"
          name="source"
          type="select"
          value={form.source}
          onChange={handleChange}
          options={accounts.map((a) => ({ value: a.id, label: `${a.type} (${a.balance})` }))}
          disabled={loading}
        />
        <InputField
          id="destination"
          label="Destination Account"
          name="destination"
          type="select"
          value={form.destination}
          onChange={handleChange}
          options={accounts.map((a) => ({ value: a.id, label: `${a.type} (${a.balance})` }))}
          disabled={loading}
        />
        <InputField
          id="amount"
          label="Amount"
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          disabled={loading}
        />
        <div className="button-row">
          <Button type="submit" disabled={loading}>
            {loading ? <Loader label="Processing..." /> : 'Transfer'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default TransferPage
