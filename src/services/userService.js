import api from '../api/axios'

export const registerUser = async userData => {
	const response = await api.post('/auth/users/register', userData)
	return response.data
}

export const loginUser = async userData => {
	const response = await api.post('/auth/users/login', userData)
	return response.data
}

export const logoutUser = async () => {
	const response = await api.post('/auth/users/logout')
	return response.data
}

export const checkAuth = async () => {
	const response = await api.get('/auth/users/check-auth')
	return response.data
}

export const GetAllUsers = async () => {
	const response = await api.get('/auth/users/all-users')
	return response.data
}
