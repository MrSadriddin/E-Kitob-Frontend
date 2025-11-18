import axios from 'axios'

const api = axios.create({
	baseURL: 'http://localhost:2620/api',
	headers: {
		'Content-Type': 'application/json',
	},
	withCredentials: true,
})

api.interceptors.response.use(
	res => res,
	err => {
		console.error('API error:', err.response?.data || err.message)
		return Promise.reject(err)
	}
)

export default api
