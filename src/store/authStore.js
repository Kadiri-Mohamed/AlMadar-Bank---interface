import create from 'zustand'
import { login as loginRequest, logout as logoutRequest } from '../api/authService'
import { saveToken, clearToken, getToken } from '../utils/tokenService'
import { parseApiError } from '../utils/api'
import { useAccountsStore } from './accountsStore'

const initialState = {
  token: getToken(),
  loading: false,
  error: null,
}

export const useAuthStore = create((set) => ({
  ...initialState,
  login: async (credentials) => {
    set({ loading: true, error: null })

    try {
      const response = await loginRequest(credentials)
      const token = response.data?.token || response.data?.access_token
      if (!token) {
        throw new Error('Authentication token not returned from server.')
      }

      saveToken(token)
      set({ token, loading: false, error: null })
      return response.data
    } catch (error) {
      set({ error: parseApiError(error), loading: false })
      throw error
    }
  },
  logout: async () => {
    set({ loading: true, error: null })
    try {
      await logoutRequest()
    } catch {
      // Always clear auth state even when the logout API fails.
    } finally {
      clearToken()
      useAccountsStore.getState().reset()
      set({ token: null, loading: false, error: null })
    }
  },
  resetAuth: () => {
    clearToken()
    useAccountsStore.getState().reset()
    set({ token: null, loading: false, error: null })
  },
}))
