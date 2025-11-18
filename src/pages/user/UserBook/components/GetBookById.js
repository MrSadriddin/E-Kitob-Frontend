import { useEffect, useState } from 'react'
import { getBookById } from '../../../../services/bookService'
import { PuffLoader } from 'react-spinners'
import { formatPrice } from './helper/formatPrice'

export default function GetBookById({ isOpen, onClose, bookId }) {
	const [book, setBook] = useState(null)
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		if (!bookId || !isOpen) return

		const fetchBook = async () => {
			setLoading(true)
			try {
				const data = await getBookById(bookId)
				setBook(data)
			} catch (error) {
				console.error('Kitobni olishda xatolik:', error)
			} finally {
				setLoading(false)
			}
		}

		fetchBook()
	}, [bookId, isOpen])

	if (!isOpen) return null

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4'>
			<div className='bg-white text-black rounded-2xl shadow-2xl w-full max-w-7xl h-[90vh] relative flex flex-col lg:flex-row overflow-hidden'>
				{/* ✖ Yopish tugmasi */}
				<button
					onClick={onClose}
					className='absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full text-black transition-colors duration-200 z-10'
				>
					✕
				</button>

				{/* 🖼️ Chap tomon (Rasm) */}
				<div className='lg:w-1/2 w-full h-64 lg:h-full bg-gray-100 flex items-center justify-center flex-shrink-0'>
					{loading ? (
						<div className='flex justify-center items-center w-full h-full'>
							<PuffLoader size={45} color='#000' />
						</div>
					) : (
						<img
							src={book?.image}
							alt={book?.title}
							className='w-full h-full object-cover'
							onError={e => {
								e.target.src =
									'https://via.placeholder.com/600x800/ffffff/000000?text=Rasm+Mavjud+Emas'
							}}
						/>
					)}
				</div>

				{/* 📖 O‘ng tomon (ma’lumotlar scroll bilan) */}
				<div className='lg:w-1/2 w-full h-full overflow-y-auto p-5 sm:p-6 lg:p-8'>
					{loading ? (
						<div className='flex justify-center items-center h-full'>
							<div className='text-center'>
								<PuffLoader size={35} color='#000' />
								<p className='mt-3 text-gray-700'>Maʼlumot yuklanmoqda...</p>
							</div>
						</div>
					) : !book ? (
						<div className='flex flex-col justify-center items-center h-full text-center'>
							<div className='text-6xl mb-3'>📚</div>
							<h3 className='text-xl font-semibold text-black mb-2'>
								Maʼlumot topilmadi
							</h3>
							<p className='text-gray-600'>
								Kitob topilmadi yoki o'chirib yuborilgan.
							</p>
						</div>
					) : (
						<div className='space-y-6'>
							{/* Sarlavha */}
							<div className='border-b border-gray-300 pb-3'>
								<h1 className='text-2xl sm:text-3xl font-bold text-black'>
									{book.title}
								</h1>
							</div>

							{/* Muallif, sana va narx */}
							<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
								<div className='bg-gray-100 rounded-lg p-4 border border-gray-300'>
									<p className='text-sm text-gray-600 font-medium mb-1'>
										Muallif
									</p>
									<p className='text-lg font-semibold text-black'>
										{book.author}
									</p>
								</div>
								<div className='bg-gray-100 rounded-lg p-4 border border-gray-300'>
									<p className='text-sm text-gray-600 font-medium mb-1'>
										Nashr yili
									</p>
									<p className='text-lg font-semibold text-black'>
										{book.dateBook}
									</p>
								</div>
								{/* ✅ Narx qo'shildi */}
								<div className='bg-gray-100 rounded-lg p-4 border border-gray-300 sm:col-span-2'>
									<p className='text-sm text-gray-600 font-medium mb-1'>
										Narxi
									</p>
									<p className='text-lg font-semibold text-green-600'>
										{formatPrice(book.price)} so'm
									</p>
								</div>
							</div>

							{/* Tavsif */}
							<div>
								<h3 className='text-lg font-semibold text-black mb-3'>
									Kitob haqida
								</h3>
								<div className='bg-gray-50 rounded-xl p-5 border border-gray-200'>
									<p className='text-gray-800 leading-relaxed text-justify whitespace-pre-line'>
										{book.description}
									</p>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
