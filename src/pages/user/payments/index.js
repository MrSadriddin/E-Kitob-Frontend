import { useEffect, useState } from 'react'
import { getUserTransfers } from '../../../services/transferService'
import { MdOutlineCheckCircle, MdAccessTime, MdPayment } from 'react-icons/md'
import { PuffLoader } from 'react-spinners'

export default function Payments() {
	const [transfers, setTransfers] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const fetchTransfers = async () => {
			try {
				const response = await getUserTransfers()
				setTransfers(Array.isArray(response) ? response : [])
			} catch (error) {
				console.error('To‘lovlarni olishda xatolik:', error)
			} finally {
				setLoading(false)
			}
		}

		fetchTransfers()
	}, [])

	return (
		<div className='container mx-auto px-4 py-8'>
			<h1 className='text-3xl font-bold text-gray-800 mb-6'>To‘lovlar</h1>

			{/* Loading holati */}
			{loading ? (
				<div className='text-center py-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex justify-center'>
					<PuffLoader />
				</div>
			) : transfers.length === 0 ? (
				<div className='text-center text-gray-400 py-16 border-2 border-dashed border-gray-200 rounded-xl'>
					Hozircha to‘lovlar mavjud emas.
				</div>
			) : (
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
					{transfers.map(item => (
						<div
							key={item._id}
							className='bg-white shadow-sm border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200'
						>
							{/* Status belgisi */}
							<div className='flex items-center justify-between mb-4'>
								<div className='flex items-center gap-2'>
									<MdPayment className='text-green-500 text-2xl' />
									<h2 className='text-lg font-semibold text-gray-800'>
										{item.paymentMethod?.toUpperCase() || 'Noma’lum'}
									</h2>
								</div>

								{item.status === 'completed' ? (
									<span className='flex items-center gap-1 text-green-600 text-sm font-medium'>
										<MdOutlineCheckCircle /> Yakunlandi
									</span>
								) : (
									<span className='flex items-center gap-1 text-yellow-500 text-sm font-medium'>
										<MdAccessTime /> Kutilmoqda
									</span>
								)}
							</div>

							{/* Summasi */}
							<p className='text-2xl font-bold text-green-600 mb-2'>
								{item.amount?.toLocaleString()} so‘m
							</p>

							{/* Kitob ID */}
							<p className='text-sm text-gray-500 mb-2'>
								Kitob ID: <span className='font-mono'>{item.book?._id}</span>
							</p>

							{/* Sana */}
							<p className='text-xs text-gray-400'>
								{new Date(item.createdAt).toLocaleString('uz-UZ', {
									day: '2-digit',
									month: '2-digit',
									year: 'numeric',
									hour: '2-digit',
									minute: '2-digit',
								})}
							</p>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
