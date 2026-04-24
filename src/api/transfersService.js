import client from './axiosClient'

export const createTransfer = (payload) => client.post('/transfers', payload)
