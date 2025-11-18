import { createContext, useState, useContext, useEffect } from 'react'
import { checkAuth, logoutUser } from '../services/userService'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null)
	const [isAuthenticated, setIsAuthenticated] = useState(false)
	const [loading, setLoading] = useState(true)

	const checkAuthStatus = async () => {
		try {
			const response = await checkAuth()
			if (response.isAuthenticated) {
				setUser(response.user)
				setIsAuthenticated(true)
			} else {
				setUser(null)
				setIsAuthenticated(false)
			}
		} catch (error) {
			setUser(null)
			setIsAuthenticated(false)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		checkAuthStatus()
	}, [])

	const login = userData => {
		setUser(userData)
		setIsAuthenticated(true)
	}

	const logout = async () => {
		await logoutUser()
		setUser(null)
		setIsAuthenticated(false)
	}

	return (
		<AuthContext.Provider
			value={{ user, isAuthenticated, loading, login, logout, checkAuthStatus }}
		>
			{!loading && children}
		</AuthContext.Provider>
	)
}

export const useAuth = () => {
	const context = useContext(AuthContext)
	if (!context) {
		throw new Error('useAuth must be used within an AuthProvider')
	}
	return context
}
