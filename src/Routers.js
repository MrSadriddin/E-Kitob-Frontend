import { Route, Routes, Navigate } from 'react-router-dom'
import App from './App'
import Navbar from './components/navbar/Navbar'
import Register from './pages/auth/register/Register'
import LoginPage from './pages/auth/login/Login'
import AdminDashboard from './pages/admin/dashboard'
import AdminBooks from './pages/admin/books'
import AdminUsers from './pages/admin/users'
import AdminReports from './pages/admin/reports'
import UserDashboard from './pages/user/dashboard'
import UserBooks from './pages/user/books'
import UserPayments from './pages/user/payments'
import { useAuth } from './context/AuthContext'
import AdminLayout from './layouts/AdminLayout'
import UserLayout from './layouts/UserLayout'
import UserOwnBooks from './pages/user/UserBook'

// Protected routes uchun
function PrivateRoute({ children }) {
	const { isAuthenticated, loading, user } = useAuth()

	if (loading) {
		return <div>Loading...</div>
	}

	if (!isAuthenticated) {
		return <Navigate to='/login' />
	}

	if (children.type === AdminDashboard && user?.role !== 'admin') {
		return <Navigate to='/user/dashboard' />
	}

	return children
}

function PublicOnlyRoute({ children }) {
	const { isAuthenticated, loading, user } = useAuth()

	if (loading) {
		return <div>Loading...</div>
	}

	if (isAuthenticated) {
		return (
			<Navigate
				to={user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'}
			/>
		)
	}

	return children
}

function Routers() {
	const { isAuthenticated, user } = useAuth()

	return (
		<div className='min-h-screen bg-background text-foreground'>
			<Navbar />
			<div className='mt-16'>
				<Routes>
					<Route path='/' element={<App />} />

					<Route
						path='/login'
						element={
							<PublicOnlyRoute>
								<LoginPage />
							</PublicOnlyRoute>
						}
					/>
					<Route
						path='/register'
						element={
							<PublicOnlyRoute>
								<Register />
							</PublicOnlyRoute>
						}
					/>

					{/* Admin Routes */}
					<Route
						path='/admin/*'
						element={
							<PrivateRoute>
								<AdminLayout>
									<Routes>
										<Route path='dashboard' element={<AdminDashboard />} />
										<Route path='books' element={<AdminBooks />} />
										<Route path='users' element={<AdminUsers />} />
										<Route path='reports' element={<AdminReports />} />
									</Routes>
								</AdminLayout>
							</PrivateRoute>
						}
					/>

					{/* User Routes */}
					<Route
						path='/user/*'
						element={
							<PrivateRoute>
								<UserLayout>
									<Routes>
										<Route path='dashboard' element={<UserDashboard />} />
										<Route path='books' element={<UserBooks />} />
										<Route path='own-books' element={<UserOwnBooks />} />
										<Route path='payments' element={<UserPayments />} />
									</Routes>
								</UserLayout>
							</PrivateRoute>
						}
					/>

					<Route
						path='*'
						element={
							isAuthenticated ? (
								<Navigate
									to={
										user?.role === 'admin'
											? '/admin/dashboard'
											: '/user/dashboard'
									}
								/>
							) : (
								<Navigate to='/login' />
							)
						}
					/>
				</Routes>
			</div>
		</div>
	)
}

export default Routers
