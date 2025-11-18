import { useRequireAuth } from '../../../hooks/useRequireAuth'
import { useAuth } from '../../../context/AuthContext'

export default function AdminDashboard() {
	const { user } = useAuth()
	useRequireAuth()

	return (
		<div className='min-h-screen p-8'>
			<div className='max-w-full bg-white rounded-lg shadow-lg p-6'>
				<h1 className='text-2xl font-bold mb-4'>
					Salom, {user?.name || 'Admin'}!
				</h1>
			</div>
		</div>
	)
}
