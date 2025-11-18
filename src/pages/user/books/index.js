import { useEffect, useState } from 'react'
import { AiOutlineEye } from 'react-icons/ai'
import { MdShoppingCartCheckout } from 'react-icons/md'
import { getNotOwnBooks, updateBook } from '../../../services/bookService'
import { PuffLoader } from 'react-spinners'
import GetBookById from './components/GetBookById'
import BuyBooks from './components/BuyBooks'
import { formatPrice } from './components/helper/formatPrice'

export default function Books() {
	const [isViewBook, setIsViewBook] = useState(false)
	const [selectedBookId, setSelectedBookId] = useState(null)
	const [isBuyBooks, setIsBuyBooks] = useState(false)
	const [selectedBook, setSelectedBook] = useState(null)
	const [books, setBooks] = useState([])
	const [loading, setLoading] = useState(false)

	const fetchBooks = async () => {
		setLoading(true)
		try {
			const data = await getNotOwnBooks()
			setBooks(data)
		} catch (error) {
			console.error('Kitoblarni olishda xatolik:', error)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchBooks()
	}, [])

	const handleViewBook = id => {
		setSelectedBookId(id)
		setIsViewBook(true)
	}

	const handleBuyBooks = book => {
		setSelectedBook(book)
		setIsBuyBooks(true)
	}

	const handleUpdateBook = async updatedData => {
		try {
			const response = await updateBook(selectedBook._id, updatedData)
			console.log('Yangilangan kitob:', response)

			const updatedBook = response.book

			setBooks(prev =>
				prev.map(b => (b._id === updatedBook._id ? updatedBook : b))
			)

			setIsBuyBooks(false)
			setSelectedBook(null)
		} catch (error) {
			console.log('Yangilash xatosi:', error)
		}
	}
	console.log(books)
	return (
		<div className='container mx-auto px-4 py-8'>
			<div className='flex justify-between items-center mb-8'>
				<h1 className='text-3xl font-bold text-gray-800'>Kitoblar</h1>
			</div>

			{loading ? (
				<div className='text-center py-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex justify-center'>
					<PuffLoader />
				</div>
			) : (
				<div>
					{books.length === 0 ? (
						<div className='text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300'>
							<p className='text-xl text-gray-500 mb-4'>
								Hozircha kitoblar mavjud emas
							</p>
						</div>
					) : (
						<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
							{books.map((book, index) => (
								<div
									key={book._id || index}
									className='border border-gray-200 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-5 flex flex-col h-full'
								>
									<div className='h-64 w-full overflow-hidden rounded-lg mb-4'>
										<img
											src={book.image}
											alt='Kitob rasmi'
											className='w-full h-full object-cover transition-transform duration-500 hover:scale-105'
										/>
									</div>

									<h2 className='text-lg font-semibold text-gray-800 line-clamp-2 mb-2'>
										{book.title}
									</h2>

									<p className='text-gray-600 text-sm flex-1 overflow-hidden line-clamp-3 mb-4'>
										{book.description}
									</p>

									<div className='mb-4'>
										<p className='text-lg font-bold text-green-600'>
											{formatPrice(book.price)} so'm
										</p>
									</div>

									<div className='flex justify-between pt-3 border-t border-gray-100'>
										<button
											onClick={() => handleViewBook(book._id)}
											className='flex items-center gap-2 px-3 py-2 border text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200'
										>
											<AiOutlineEye className='text-lg max-sm:text-xs' />
											<span className='text-sm max-sm:text-xs'>Ko'rish</span>
										</button>
										<button
											onClick={() => handleBuyBooks(book)}
											className='flex items-center gap-2 px-3 py-2 border text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200'
										>
											<MdShoppingCartCheckout className='text-lg max-sm:text-xs' />
											<span className='text-sm max-sm:text-xs'>
												Sotib olish
											</span>
										</button>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			)}

			<GetBookById
				isOpen={isViewBook}
				onClose={() => setIsViewBook(false)}
				bookId={selectedBookId}
			/>

			<BuyBooks
				isOpen={isBuyBooks}
				onClose={() => {
					setIsBuyBooks(false)
					setSelectedBook(null)
				}}
				onUpdate={handleUpdateBook}
				book={selectedBook}
			/>
		</div>
	)
}
