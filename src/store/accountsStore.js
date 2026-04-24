import create from 'zustand'
import { getAccounts, getAccountTransactions } from '../api/accountsService'
import { parseApiError } from '../utils/api'

const initialState = {
  accounts: [],
  transactions: [],
  selectedAccountId: null,
  loading: false,
  error: null,
}

export const useAccountsStore = create((set) => ({
  ...initialState,
  fetchAccounts: async () => {
    set({ loading: true, error: null })
    try {
      const response = await getAccounts()
      set({ accounts: response.data || [], loading: false })
      return response.data
    } catch (error) {
      set({ error: parseApiError(error), loading: false })
      throw error
    }
  },
  fetchTransactions: async (accountId) => {
    set({ loading: true, error: null, selectedAccountId: accountId })
    try {
      const response = await getAccountTransactions(accountId)
      set({ transactions: response.data || [], loading: false })
      return response.data
    } catch (error) {
      set({ error: parseApiError(error), loading: false })
      throw error
    }
  },
  reset: () => set({ ...initialState }),
}))
