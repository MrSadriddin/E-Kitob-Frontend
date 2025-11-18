import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const useRequireAuth = (redirectTo = '/login') => {
	const { isAuthenticated, loading, checkAuthStatus } = useAuth()
	const navigate = useNavigate()

	useEffect(() => {
		const verifyAuth = async () => {
			await checkAuthStatus()
			if (!loading && !isAuthenticated) {
				navigate(redirectTo)
			}
		}

		verifyAuth()
	}, [checkAuthStatus, isAuthenticated, loading, navigate, redirectTo])

	return { isAuthenticated, loading }
}
