import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/navbar/Navbar'
import { RiDashboardLine, RiBookLine, RiWallet3Line } from 'react-icons/ri'

export default function UserLayout({ children }) {
	const [isSidebarOpen, setIsSidebarOpen] = useState(true)
	const location = useLocation()
	const { user } = useAuth()

	// Close sidebar on mobile when route changes
	useEffect(() => {
		if (window.innerWidth < 768) {
			setIsSidebarOpen(false)
		}
	}, [location.pathname])

	// Handle window resize
	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth < 768) {
				setIsSidebarOpen(false)
			} else {
				setIsSidebarOpen(true)
			}
		}

		window.addEventListener('resize', handleResize)
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	const menuItems = [
		{ path: '/user/dashboard', label: 'Bosh sahifa', icon: RiDashboardLine },
		{ path: '/user/books', label: 'Kitoblar', icon: RiBookLine },
		{ path: '/user/own-books', label: 'Mening kitoblarim', icon: RiBookLine },
		{ path: '/user/payments', label: "To'lovlar", icon: RiWallet3Line },
	]

	return (
		<div className='min-h-screen bg-gray-50'>
			{/* Navbar */}
			<Navbar
				isSidebarOpen={isSidebarOpen}
				onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
			/>

			{/* Sidebar */}
			<aside
				className={`
          fixed left-0 h-[calc(100vh-4rem)] bg-white border-r border-gray-200
          w-64 transition-all duration-300 ease-in-out z-30
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:w-${isSidebarOpen ? '64' : '20'}
        `}
			>
				{/* User Info */}
				<div className='p-4 border-b border-gray-200'>
					<div className='flex items-center gap-3'>
						<div className='h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center'>
							<span className='text-blue-600 font-semibold'>
								{user?.name?.charAt(0) || 'A'}
							</span>
						</div>
						<div
							className={`transition-opacity duration-300 ${
								!isSidebarOpen ? 'md:hidden' : ''
							}`}
						>
							<p className='font-medium text-gray-900'>
								{user?.name || 'Admin'}
							</p>
							<p className='text-sm text-gray-500'>
								{user?.role || 'Administrator'}
							</p>
						</div>
					</div>
				</div>

				{/* Navigation */}
				<nav className='p-4 space-y-1'>
					{menuItems.map(item => {
						const Icon = item.icon
						const isActive = location.pathname === item.path

						return (
							<Link
								key={item.path}
								to={item.path}
								className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                  ${
										isActive
											? 'bg-blue-50 text-blue-600'
											: 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
									}
                `}
							>
								<Icon
									className={`flex-shrink-0 h-5 w-5 ${
										isActive ? 'text-blue-600' : 'text-gray-400'
									}`}
								/>
								<span
									className={`transition-opacity duration-300 ${
										!isSidebarOpen ? 'md:hidden' : ''
									}`}
								>
									{item.label}
								</span>
							</Link>
						)
					})}
				</nav>
			</aside>

			{/* Mobile Overlay */}
			{isSidebarOpen && (
				<div
					className='fixed inset-0 bg-black bg-opacity-50 transition-opacity md:hidden z-20'
					onClick={() => setIsSidebarOpen(false)}
				/>
			)}

			{/* Main Content */}
			<main
				className={` min-h-screen transition-all duration-300
          ${isSidebarOpen ? 'md:pl-64' : 'md:pl-20'}
        `}
			>
				<div className='p-6'>{children}</div>
			</main>
		</div>
	)
}
