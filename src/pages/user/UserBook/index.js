// UserOwnBooks.jsx
import { useEffect, useState } from 'react'
import { AiOutlineEye } from 'react-icons/ai'
import { MdMenuBook } from 'react-icons/md'
import { getOwnBooks } from '../../../services/bookService'
import { PuffLoader } from 'react-spinners'
import GetBookById from './components/GetBookById'
import BuyBooks from './components/BuyBooks'
import PDFViewer from './components/PDFViewer' // YANGI
import { formatPrice } from './components/helper/formatPrice'

export default function UserOwnBooks() {
	const [isViewBook, setIsViewBook] = useState(false)
	const [selectedBookId, setSelectedBookId] = useState(null)
	const [isBuyBooks, setIsBuyBooks] = useState(false)
	const [selectedBook, setSelectedBook] = useState(null)
	const [isPDFOpen, setIsPDFOpen] = useState(false) // YANGI
	const [books, setBooks] = useState([])
	const [loading, setLoading] = useState(false)

	const fetchBooks = async () => {
		setLoading(true)
		try {
			const data = await getOwnBooks()
			setBooks(Array.isArray(data) ? data : [])
		} catch (error) {
			console.error('Kitoblarni olishda xatolik:', error)
			setBooks([])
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

	// XAVFSIZ O‘QISH – PDF.js orqali
	const handleReadBook = () => {
		setIsPDFOpen(true)
	}

	return (
		<div className='container mx-auto px-4 py-8'>
			<div className='flex justify-between items-center mb-8'>
				<h1 className='text-3xl font-bold text-gray-800'>
					Sotib olingan kitoblar
				</h1>
			</div>

			{/* LOADING */}
			{loading ? (
				<div className='flex justify-center items-center py-24 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300'>
					<PuffLoader size={60} />
				</div>
			) : (
				<div>
					{/* BO‘SH */}
					{books.length === 0 ? (
						<div className='text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300'>
							<p className='text-xl text-gray-500 mb-4'>
								Hozircha sotib olingan kitoblar yo‘q
							</p>
							<p className='text-sm text-gray-400'>
								Kitob sotib oling va bu yerda ko‘rinadi
							</p>
						</div>
					) : (
						/* KITOBLAR GRID */
						<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
							{books.map(book => (
								<div
									key={book._id}
									className='border border-gray-200 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-5 flex flex-col h-full'
								>
									{/* RASIM */}
									<div className='h-64 w-full overflow-hidden rounded-lg mb-4'>
										<img
											src={book.image}
											alt={book.title}
											className='w-full h-full object-cover transition-transform duration-500 hover:scale-105'
											onError={e => {
												e.target.src = '/placeholder-book.jpg'
											}}
										/>
									</div>

									{/* SARLAVHA */}
									<h2 className='text-lg font-semibold text-gray-800 line-clamp-2 mb-2'>
										{book.title}
									</h2>

									{/* TAVSIF */}
									<p className='text-gray-600 text-sm flex-1 line-clamp-3 mb-4'>
										{book.description}
									</p>

									{/* NARX */}
									<div className='mb-4'>
										<p className='text-lg font-bold text-green-600'>
											{formatPrice(book.price)} so'm
										</p>
									</div>

									{/* TUGMALAR */}
									<div className='flex justify-between gap-2 pt-3 border-t border-gray-100'>
										{/* KO‘RISH */}
										<button
											onClick={() => handleViewBook(book._id)}
											className='flex items-center justify-center gap-1.5 px-3 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200 text-sm flex-1'
										>
											<AiOutlineEye className='text-lg' />
											<span className='hidden sm:inline'>Ko'rish</span>
											<span className='sm:hidden'>Ko'r</span>
										</button>

										{/* O‘QISH – PDF.js */}
										<button
											onClick={handleReadBook}
											className='flex items-center justify-center gap-1.5 px-3 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md flex-1'
										>
											<MdMenuBook className='text-lg' />
											<span>O'qish</span>
										</button>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			)}

			{/* MODALLAR */}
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
				book={selectedBook}
			/>

			{/* YANGI: XAVFSIZ PDF VIEWER */}
			<PDFViewer isOpen={isPDFOpen} onClose={() => setIsPDFOpen(false)} />
		</div>
	)
}
