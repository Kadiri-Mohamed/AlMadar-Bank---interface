import client from './axiosClient'

export const getAccounts = () => client.get('/accounts')
export const getAccountTransactions = (accountId) =>
  client.get(`/accounts/${accountId}/transactions`)
