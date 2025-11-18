import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
	RiMenuFoldLine,
	RiMenuUnfoldLine,
	RiUser3Line,
	RiLogoutBoxRLine,
	RiDashboardLine,
} from 'react-icons/ri'
import { TbHome } from 'react-icons/tb'

function Navbar({ isSidebarOpen, onToggleSidebar }) {
	const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
	const location = useLocation()
	const navigate = useNavigate()
	const { user, logout } = useAuth()

	const isDashboardRoute =
		location.pathname.includes('/dashboard') ||
		location.pathname.includes('/admin') ||
		location.pathname.includes('/user')

	const isHome = location.pathname === '/'

	const handleLogout = async () => {
		await logout()
		navigate('/login')
	}

	return (
		<nav className='fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50'>
			<div className='mx-auto px-4'>
				<div className='flex h-16 justify-between items-center'>
					{/* Left section */}
					<div className='flex items-center'>
						{isDashboardRoute && (
							<button
								onClick={() => onToggleSidebar()}
								className='p-2 rounded-lg hover:bg-gray-100 transition-colors'
							>
								{isSidebarOpen ? (
									<RiMenuFoldLine className='h-6 w-6 text-gray-600' />
								) : (
									<RiMenuUnfoldLine className='h-6 w-6 text-gray-600' />
								)}
							</button>
						)}
						<Link to='/' className='ml-2 flex items-center gap-2'>
							<span className='text-xl font-semibold text-gray-800'>
								E-Kitob
							</span>
						</Link>
					</div>

					{/* Right section */}
					<div className='flex items-center gap-4'>
						{user ? (
							<div className='relative'>
								<button
									onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
									className='flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100'
								>
									<span className='hidden md:block text-sm font-medium'>
										{user.name || 'Foydalanuvchi'}
									</span>
									<div className='h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center'>
										<RiUser3Line className='h-5 w-5 text-gray-600' />
									</div>
								</button>

								{/* Profile Dropdown */}
								{isProfileMenuOpen && (
									<div className='absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50'>
										{isHome ? (
											<Link
												to={
													user.role === 'admin'
														? '/admin/dashboard'
														: '/user/dashboard'
												}
												className='flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
											>
												<RiDashboardLine className='h-5 w-5' />
												Dashboard
											</Link>
										) : (
											<Link
												to={'/'}
												className='flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
											>
												<TbHome className='h-5 w-5' />
												Bosh sahifa
											</Link>
										)}
										<button
											onClick={handleLogout}
											className='flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50'
										>
											<RiLogoutBoxRLine className='h-5 w-5' />
											Chiqish
										</button>
									</div>
								)}
							</div>
						) : (
							<div className='flex items-center gap-4'>
								<Link to='/' className='block hover:text-primary transition'>
									Bosh sahifa
								</Link>
								<Link
									to='/login'
									className='block hover:text-primary transition'
								>
									Kirish
								</Link>
								<Link
									to='/register'
									className='block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-center'
								>
									Ro'yxatdan o'tish
								</Link>
							</div>
						)}
					</div>
				</div>
			</div>
		</nav>
	)
}

export default Navbar
