import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'
import { formatPrice } from './helper/formatPrice'

export default function DeleteBook({ isOpen, onClose, onUpdate, book }) {
	const [loading, setLoading] = useState(false)
	const [bookData, setBookData] = useState(null)

	useEffect(() => {
		// ✅ Har safar modal ochilganda yangi ma'lumotni olish
		if (isOpen && book) {
			setBookData(book)
		}
	}, [isOpen, book]) // book prop o'zgarganda ham yangilansin

	if (!isOpen) return null

	const handleDelete = async () => {
		setLoading(true)
		try {
			await onUpdate(bookData)
			onClose()
		} catch (error) {
			console.error('Oʻchirishda xatolik:', error)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4'>
			<div className='bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[80vh] relative flex flex-col lg:flex-row overflow-hidden'>
				<button
					onClick={onClose}
					className='absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full text-black transition-colors duration-200 z-10'
				>
					✕
				</button>

				<div className='lg:w-1/2 w-full h-64 lg:h-full bg-gray-100 flex items-center justify-center flex-shrink-0'>
					{bookData?.image ? (
						<img
							src={bookData.image}
							alt={bookData.title}
							className='w-full h-full object-cover'
							onError={e => {
								e.target.src =
									'https://via.placeholder.com/600x800/eeeeee/000000?text=Rasm+Mavjud+Emas'
							}}
						/>
					) : (
						<div className='flex flex-col items-center justify-center text-gray-400 text-center px-3'>
							📕
							<p className='mt-2 text-sm'>Rasm mavjud emas</p>
						</div>
					)}
				</div>

				<div className='lg:w-1/2 w-full h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-center'>
					<h1 className='text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-3'>
						{bookData?.title || 'Kitob nomi'}
					</h1>
					<p className='text-gray-600 text-center text-base sm:text-lg mb-2'>
						Muallif: <span className='font-medium'>{bookData?.author}</span>
					</p>

					{/* ✅ Yangilangan narx */}
					{bookData?.price && (
						<p className='text-green-600 text-center text-lg font-bold mb-4'>
							Narxi: {formatPrice(bookData.price)} so'm
						</p>
					)}

					<p className='text-center text-gray-700 mb-8 leading-relaxed'>
						Bu kitobni oʻchirishni tasdiqlaysizmi? <br />
						<span className='font-medium text-red-600'>
							Amalni qaytarib boʻlmaydi.
						</span>
					</p>

					<div className='flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6'>
						<button
							onClick={onClose}
							className='w-full sm:w-auto px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200'
							disabled={loading}
						>
							Bekor qilish
						</button>

						<button
							onClick={handleDelete}
							className='block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-center flex items-center gap-2 min-w-[140px] justify-center'
							disabled={loading}
						>
							{loading ? (
								<ClipLoader size={20} color='#fff' />
							) : (
								<>
									🗑️ <span>Ha, oʻchirish</span>
								</>
							)}
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}
