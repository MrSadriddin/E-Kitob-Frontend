import { useEffect, useState } from 'react'
import { GetAllUsers } from '../../../services/userService'
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
	Cell,
} from 'recharts'
import { PuffLoader } from 'react-spinners'
import { Users, Clock, CheckCircle } from 'lucide-react'

export default function Reports() {
	const [users, setUsers] = useState([])
	const [loading, setLoading] = useState(false)
	const [reportData, setReportData] = useState({
		totalUsers: 0,
		pendingUsers: 0,
		completedUsers: 0,
		totalCompletedAmount: 0,
	})

	useEffect(() => {
		const fetchUsers = async () => {
			setLoading(true)
			try {
				const response = await GetAllUsers()
				setUsers(response.users)
				generateReport(response.users)
			} catch (error) {
				console.log(error)
			} finally {
				setLoading(false)
			}
		}

		fetchUsers()
	}, [])

	const generateReport = users => {
		let totalUsers = users.length
		let pendingUsers = 0
		let completedUsers = 0
		let totalCompletedAmount = 0

		users.forEach(user => {
			if (user.payments && user.payments.length > 0) {
				const hasPending = user.payments.some(p => p.status === 'pending')
				const hasCompleted = user.payments.some(p => p.status === 'completed')

				if (hasPending) pendingUsers += 1
				if (hasCompleted) completedUsers += 1

				user.payments.forEach(payment => {
					if (payment.status === 'completed') {
						totalCompletedAmount += payment.amount
					}
				})
			}
		})

		setReportData({
			totalUsers,
			pendingUsers,
			completedUsers,
			totalCompletedAmount,
		})
	}

	// Minglik format: 1 234 567
	const formatNumber = num => {
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
	}

	// Chart ma'lumotlari – faqat completed
	const chartData = [
		{
			status: 'Jarayonda',
			foydalanuvchilar: reportData.pendingUsers,
			color: '#e5e7eb', // light gray
		},
		{
			status: 'Qabul qilingan',
			foydalanuvchilar: reportData.completedUsers,
			summa: reportData.totalCompletedAmount,
			color: '#1f2937', // dark gray (almost black)
		},
	]

	// Custom Tooltip
	const CustomTooltip = ({ active, payload, label }) => {
		if (active && payload && payload.length) {
			return (
				<div className='bg-white p-4 rounded-lg shadow-md border border-gray-300'>
					<p className='font-medium text-gray-900'>{label}</p>
					{payload.map((entry, index) => (
						<p key={index} className='text-sm text-gray-700'>
							{entry.name === 'foydalanuvchilar'
								? `Foydalanuvchilar: ${entry.value}`
								: `To‘lov: ${formatNumber(entry.value)} so‘m`}
						</p>
					))}
				</div>
			)
		}
		return null
	}

	return (
		<div className='container mx-auto px-4 py-8 max-w-7xl'>
			<div className='mb-8'>
				<h1 className='text-3xl font-bold text-black flex items-center gap-3'>
					Hisobot
				</h1>
				<p className='text-gray-600 mt-1'>
					Faqat qabul qilingan to‘lovlar statistikasi
				</p>
			</div>

			{loading ? (
				<div className='text-center py-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex justify-center'>
					<PuffLoader />
				</div>
			) : (
				<>
					{/* Statistik kartochkalar – faqat oq va qora */}
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10'>
						{/* Jami foydalanuvchilar */}
						<div className='bg-white border border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-gray-600 text-sm font-medium'>
										Jami foydalanuvchilar
									</p>
									<p className='text-3xl font-bold text-black mt-1'>
										{reportData.totalUsers}
									</p>
								</div>
								<Users className='w-9 h-9 text-gray-700' />
							</div>
						</div>

						{/* Jarayonda */}
						<div className='bg-white border border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-gray-600 text-sm font-medium'>Jarayonda</p>
									<p className='text-3xl font-bold text-black mt-1'>
										{reportData.pendingUsers}
									</p>
								</div>
								<Clock className='w-9 h-9 text-gray-700' />
							</div>
						</div>

						{/* Qabul qilingan */}
						<div className='bg-black text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-gray-300 text-sm font-medium'>
										Qabul qilingan
									</p>
									<p className='text-3xl font-bold mt-1'>
										{reportData.completedUsers}
									</p>
									<p className='text-sm mt-1 opacity-90'>
										{formatNumber(reportData.totalCompletedAmount)} so‘m
									</p>
								</div>
								<CheckCircle className='w-9 h-9 text-white' />
							</div>
						</div>

						{/* Jami qabul qilingan summa (faqat completed) */}
						<div className='bg-white border-2 border-black p-6 rounded-xl shadow-md'>
							<div>
								<p className='text-gray-700 text-sm font-semibold'>
									Jami to‘lov
								</p>
								<p className='text-3xl font-bold text-black mt-1'>
									{formatNumber(reportData.totalCompletedAmount)} so‘m
								</p>
								<p className='text-xs text-gray-500 mt-1'>
									faqat muvaffaqiyatli to‘lovlar
								</p>
							</div>
						</div>
					</div>

					{/* Grafik – faqat oq va qora */}
					<div className='bg-white p-6 rounded-xl shadow-sm border border-gray-300'>
						<h2 className='text-xl font-semibold mb-6'>
							Status bo‘yicha taqsimot
						</h2>
						<ResponsiveContainer width='100%' height={350}>
							<BarChart
								data={chartData}
								margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
							>
								<CartesianGrid strokeDasharray='4 4' />
								<XAxis
									dataKey='status'
									tick={{ fill: '#374151', fontWeight: 600 }}
									axisLine={{ stroke: '#d1d5db' }}
								/>
								<YAxis
									tick={{ fill: '#374151' }}
									axisLine={{ stroke: '#d1d5db' }}
									tickFormatter={value =>
										value >= 1000 ? `${value / 1000}k` : value
									}
								/>
								<Tooltip content={<CustomTooltip />} />
								<Legend
									wrapperStyle={{ paddingTop: '20px' }}
									iconType='square'
									formatter={value => (
										<span className='text-gray-700 font-medium'>{value}</span>
									)}
								/>
								<Bar
									dataKey='foydalanuvchilar'
									name='Foydalanuvchilar'
									radius={[6, 6, 0, 0]}
								>
									{chartData.map((entry, index) => (
										<Cell key={`cell-${index}`} fill={entry.color} />
									))}
								</Bar>
								{/* Faqat "Qabul qilingan"da summa ko‘rsatiladi */}
								<Bar
									dataKey='summa'
									name='To‘lov summasi'
									radius={[6, 6, 0, 0]}
									fill='#1f2937'
								>
									{chartData.map((entry, index) => (
										<Cell
											key={`cell-sum-${index}`}
											fill={index === 1 ? '#1f2937' : 'transparent'}
										/>
									))}
								</Bar>
							</BarChart>
						</ResponsiveContainer>
					</div>
				</>
			)}
		</div>
	)
}
