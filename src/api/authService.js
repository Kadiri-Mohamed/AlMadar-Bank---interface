import client from './axiosClient'

export const login = (credentials) => client.post('/api/auth/login', credentials)
export const logout = () => client.post('/api/auth/logout')
