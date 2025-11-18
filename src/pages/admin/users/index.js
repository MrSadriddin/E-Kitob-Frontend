import { useEffect, useState } from 'react'
import { GetAllUsers } from '../../../services/userService'
import { PuffLoader } from 'react-spinners'

export default function Users() {
	const [users, setUsers] = useState([])
	const [loading, setLoading] = useState(false)

	const [searchTerm, setSearchTerm] = useState('')
	const [statusFilter, setStatusFilter] = useState('')
	const [dateFilter, setDateFilter] = useState('')

	useEffect(() => {
		const fetchUsers = async () => {
			setLoading(true)
			try {
				const response = await GetAllUsers()
				setUsers(response.users)
			} catch (error) {
				console.log(error)
			} finally {
				setLoading(false)
			}
		}

		fetchUsers()
	}, [])

	const formatPhoneNumber = phone => {
		if (!phone) return ''
		const cleaned = phone.replace(/\D/g, '')
		if (cleaned.length !== 9) return phone
		return `+998 ${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(
			5,
			7
		)} ${cleaned.slice(7, 9)}`
	}

	const getStatusText = status => {
		switch (status) {
			case 'pending':
				return 'Jarayonda'
			case 'completed':
				return 'Qabul qilingan'
			case 'failed':
				return 'Muvaffaqiyatsiz'
			default:
				return status
		}
	}

	const getStatusColor = status => {
		switch (status) {
			case 'pending':
				return 'bg-yellow-100 text-yellow-800 border-yellow-300'
			case 'completed':
				return 'bg-green-100 text-green-800 border-green-300'
			case 'failed':
				return 'bg-red-100 text-red-800 border-red-300'
			default:
				return 'bg-gray-100 text-gray-800 border-gray-300'
		}
	}

	// Filtrlash: faqat oxirgi payment ni ko‘rsatish
	const filteredUsers = users
		.map(user => {
			const payments = user.payments || []

			// Agar payments bo‘lmasa, user ni o‘tkazib yuboramiz
			if (payments.length === 0) return null

			// Oxirgi payment ni topamiz (createdAt bo‘yicha)
			const latestPayment = [...payments].sort((a, b) => {
				const dateA = a.createdAt || a.updatedAt || user.createdAt
				const dateB = b.createdAt || b.updatedAt || user.createdAt
				return new Date(dateB) - new Date(dateA)
			})[0]

			// Filtrlash
			const bookTitle = latestPayment.book?.title || ''
			const matchesSearch = bookTitle
				.toLowerCase()
				.includes(searchTerm.toLowerCase())
			const matchesStatus = statusFilter
				? latestPayment.status === statusFilter
				: true
			const matchesDate = dateFilter
				? user.createdAt.slice(0, 10) === dateFilter
				: true

			if (matchesSearch && matchesStatus && matchesDate) {
				return {
					...user,
					latestPayment,
				}
			}
			return null
		})
		.filter(Boolean) // null larni olib tashlaydi

	return (
		<div className='container mx-auto px-4 py-8'>
			<h1 className='text-3xl font-bold text-gray-800 mb-6'>
				Foydalanuvchilar
			</h1>

			{/* Filter panel */}
			<div className='flex flex-col md:flex-row items-center gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-200'>
				<input
					type='text'
					placeholder='Kitob nomi orqali qidirish...'
					value={searchTerm}
					onChange={e => setSearchTerm(e.target.value)}
					className='w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none'
				/>

				<select
					value={statusFilter}
					onChange={e => setStatusFilter(e.target.value)}
					className='w-full md:w-1/4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none'
				>
					<option value=''>Barcha holatlar</option>
					<option value='pending'>Jarayonda</option>
					<option value='completed'>Qabul qilingan</option>
					<option value='failed'>Muvaffaqiyatsiz</option>
				</select>

				<input
					type='date'
					value={dateFilter}
					onChange={e => setDateFilter(e.target.value)}
					className='w-full md:w-1/4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none'
				/>

				{/* Tozalash tugmasi */}
				<button
					onClick={() => {
						setSearchTerm('')
						setStatusFilter('')
						setDateFilter('')
					}}
					className='w-full md:w-auto px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 font-medium transition'
				>
					Filterni tozalash
				</button>
			</div>

			{/* Loading */}
			{loading ? (
				<div className='text-center py-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex justify-center'>
					<PuffLoader />
				</div>
			) : (
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
					{filteredUsers.length > 0 ? (
						filteredUsers.map(user => {
							const payment = user.latestPayment

							return (
								<div
									key={payment._id}
									className='bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition-shadow duration-300 overflow-hidden'
								>
									<div className='p-5 border-b border-gray-100 flex items-center gap-4'>
										<div className='w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-white font-bold text-lg'>
											{user.name.charAt(0).toUpperCase()}
										</div>
										<div>
											<p className='font-semibold text-gray-900'>{user.name}</p>
											<p className='text-gray-500 text-sm'>
												{formatPhoneNumber(user.phone)}
											</p>
										</div>
									</div>

									{/* Book Info */}
									{payment.book && (
										<div className='p-4'>
											<img
												src={payment.book.image}
												alt={payment.book.title}
												className='w-full h-40 object-cover rounded-lg mb-3'
											/>
											<p className='text-lg font-medium text-gray-900'>
												{payment.book.title}
											</p>
											<p className='text-sm text-gray-600'>
												Muallif: {payment.book.author}
											</p>
										</div>
									)}

									{/* Payment Info */}
									<div className='p-4 border-t border-gray-100'>
										<div className='flex justify-between items-center mb-2'>
											<span className='text-gray-700 font-medium'>
												To‘lov holati:
											</span>
											<span
												className={`px-2 py-1 text-sm rounded-full font-medium border ${getStatusColor(
													payment.status
												)}`}
											>
												{getStatusText(payment.status)}
											</span>
										</div>

										<div className='flex justify-between items-center mb-2'>
											<span className='text-gray-700 font-medium'>
												To‘lov miqdori:
											</span>
											<span className='text-gray-900 font-semibold'>
												{payment.amount} so‘m
											</span>
										</div>

										<div className='flex justify-between items-center'>
											<span className='text-gray-700 font-medium'>
												Ro‘yxatdan o‘tgan:
											</span>
											<span className='text-gray-500 text-sm'>
												{user.createdAt.slice(0, 10)}
											</span>
										</div>
									</div>
								</div>
							)
						})
					) : (
						<div className='col-span-full text-center text-gray-500 py-20 bg-gray-50 rounded-xl border border-gray-200'>
							Hech qanday foydalanuvchi topilmadi
						</div>
					)}
				</div>
			)}
		</div>
	)
}
