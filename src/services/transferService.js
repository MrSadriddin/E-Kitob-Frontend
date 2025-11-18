import api from '../api/axios'

export const createTransfer = async (bookId, paymentMethod) => {
	const { data } = await api.post('/transfer/create', { bookId, paymentMethod })
	return data
}

export const getTransferStatus = async transferId => {
	const { data } = await api.get(`/transfer/status/${transferId}`)
	return data
}

export const getUserTransfers = async () => {
	const { data } = await api.get('/transfer/my')
	return data
}
