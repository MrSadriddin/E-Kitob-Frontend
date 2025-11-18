import api from '../api/axios'

export const createBooks = async bookData => {
	const response = await api.post('/books/create', bookData)
	return response.data
}

export const getAllBooks = async () => {
	const response = await api.get('/books/getall')
	return response.data
}

export const getOwnBooks = async () => {
	const response = await api.get('/books/getown')
	return response.data
}

export const getOwnBooksRead = async () => {
	const response = await api.get('/books/read', {
		responseType: 'arraybuffer',
	})
	return response.data
}

export const getNotOwnBooks = async () => {
	const response = await api.get('/books/getnotown')
	return response.data
}

export const getBookById = async id => {
	const response = await api.get(`/books/getall/${id}`)
	return response.data
}

export const updateBook = async (id, data) => {
	const response = await api.put(`/books/update/${id}`, data)
	return response.data
}

export const deleteBook = async id => {
	const response = await api.delete(`/books/delete/${id}`)
	return response.data
}
