import { useState } from 'react'
import { ClipLoader } from 'react-spinners'
import {
	createTransfer,
	getTransferStatus,
} from '../../../../services/transferService'
import { formatPrice } from './helper/formatPrice'

export default function BuyBooks({ isOpen, onClose, book }) {
	const [loading, setLoading] = useState(false)
	const [paymentMethod, setPaymentMethod] = useState('')

	if (!isOpen || !book) return null

	const startPayment = async method => {
		setPaymentMethod(method)
		setLoading(true)

		try {
			const { redirectUrl, transferId } = await createTransfer(book._id, method)

			// 1. open payment page in a new tab (or iframe)
			const win = window.open(redirectUrl, '_blank')
			if (!win) throw new Error('Popup blocked')

			// 2. poll status until completed / failed
			const interval = setInterval(async () => {
				const { status } = await getTransferStatus(transferId)
				if (status === 'completed' || status === 'failed') {
					clearInterval(interval)
					win.close()
					setLoading(false)
					setPaymentMethod('')
					alert(
						status === 'completed'
							? `«${book.title}» muvaffaqiyatli sotib olindi!`
							: 'To‘lov amalga oshmadi.'
					)
					onClose()
				}
			}, 2000)
		} catch (e) {
			console.error(e)
			alert('Xatolik yuz berdi. Qayta urinib ko‘ring.')
			setLoading(false)
			setPaymentMethod('')
		}
	}

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white w-full max-w-4xl rounded-2xl shadow-2xl p-6 relative max-h-[90vh] overflow-auto'>
				<button
					onClick={onClose}
					className='absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full text-black transition-all duration-200'
				>
					X
				</button>

				<div className='flex flex-col lg:flex-row gap-6'>
					{/* Image */}
					<div className='lg:w-3/5'>
						<img
							src={book.image}
							alt={book.title}
							className='w-full h-full object-cover rounded-xl shadow-lg'
						/>
					</div>

					{/* Info */}
					<div className='lg:w-3/5 flex flex-col'>
						<div className='mb-6 space-y-3'>
							<div>
								<p className='text-sm text-gray-600 mb-1'>Kitob nomi:</p>
								<h3 className='text-xl font-bold text-black'>{book.title}</h3>
							</div>
							<div>
								<p className='text-sm text-gray-600 mb-1'>Muallif:</p>
								<p className='text-lg text-black'>{book.author}</p>
							</div>
							<div>
								<p className='text-sm text-gray-600 mb-1'>Nashr sanasi:</p>
								<p className='text-black'>{book.dateBook}</p>
							</div>
							<div className='pt-3 border-t border-gray-200'>
								<p className='text-sm text-gray-600 mb-1'>Narxi:</p>
								<p className='text-2xl font-bold text-black'>
									{formatPrice(book.price)} so'm
								</p>
							</div>
						</div>

						<div className='mt-auto'>
							<h3 className='text-lg font-semibold mb-4 text-black'>
								To‘lov usulini tanlang
							</h3>

							<div className='space-y-3'>
								{['payme', 'click'].map(m => (
									<button
										key={m}
										onClick={() => startPayment(m)}
										disabled={loading}
										className={`w-full p-4 border-2 rounded-lg transition-all flex items-center gap-3 ${
											loading
												? 'opacity-50 cursor-not-allowed'
												: 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
										}`}
									>
										<div className='w-12 h-12 bg-black rounded-lg flex items-center justify-center'>
											{/* simple icons */}
											<span className='text-white font-bold'>
												{m.toUpperCase()}
											</span>
										</div>
										<div className='text-left'>
											<h4 className='font-semibold text-black'>
												{m === 'payme' ? 'Payme' : 'Click'}
											</h4>
											<p className='text-sm text-gray-600'>
												{m === 'payme'
													? "Payme orqali to'lov"
													: "Click orqali to'lov"}
											</p>
										</div>
									</button>
								))}
							</div>

							{loading && (
								<div className='flex items-center justify-center gap-3 py-4 bg-gray-50 rounded-lg mt-4'>
									<ClipLoader size={20} color='#000' />
									<span className='text-black text-sm'>
										{paymentMethod === 'payme' ? 'Payme' : 'Click'} orqali
										to‘lov amalga oshirilmoqda...
									</span>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
