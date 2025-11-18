import { useEffect, useState } from 'react'
import { getAllBooks } from '../../../services/bookService'
import { getUserTransfers } from '../../../services/transferService' // NEW
import GetBookById from './components/GetBookById'
import BuyBooks from './components/BuyBooks'
import { formatPrice } from './components/helper/formatPrice'
import {
	AiOutlineEye,
	MdShoppingCartCheckout,
	MdDownload,
} from 'react-icons/all'
import { PuffLoader } from 'react-spinners'

export default function UserBooks() {
	const [books, setBooks] = useState([])
	const [purchased, setPurchased] = useState(new Set()) // Set<bookId>
	const [loading, setLoading] = useState(false)

	// ---------- fetch books ----------
	const fetchBooks = async () => {
		setLoading(true)
		const data = await getAllBooks()
		setBooks(data)
		setLoading(false)
	}

	// ---------- fetch purchased transfers ----------
	const fetchPurchased = async () => {
		const transfers = await getUserTransfers() // returns array of completed transfers
		const boughtIds = new Set(transfers.map(t => t.book.toString()))
		setPurchased(boughtIds)
	}

	useEffect(() => {
		fetchBooks()
		fetchPurchased()
	}, [])

	// ---------- modal states ----------
	const [viewOpen, setViewOpen] = useState(false)
	const [buyOpen, setBuyOpen] = useState(false)
	const [selectedId, setSelectedId] = useState(null)
	const [selectedBook, setSelectedBook] = useState(null)

	const openView = id => {
		setSelectedId(id)
		setViewOpen(true)
	}
	const openBuy = b => {
		setSelectedBook(b)
		setBuyOpen(true)
	}

	const isBought = id => purchased.has(id)

	return (
		<div className='container mx-auto px-4 py-8'>
			{/* … same header … */}

			{loading ? (
				<div className='text-center py-24'>
					<PuffLoader />
				</div>
			) : (
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
					{books.map(b => (
						<div
							key={b._id}
							className='border rounded-xl p-5 flex flex-col h-full'
						>
							<div className='h-64 overflow-hidden rounded-lg mb-4'>
								<img
									src={b.image}
									alt={b.title}
									className='w-full h-full object-cover'
								/>
							</div>

							<h2 className='text-lg font-semibold line-clamp-2 mb-2'>
								{b.title}
							</h2>
							<p className='text-gray-600 text-sm flex-1 line-clamp-3 mb-4'>
								{b.description}
							</p>
							<p className='text-lg font-bold text-green-600'>
								{formatPrice(b.price)} so'm
							</p>

							<div className='flex justify-between pt-3 border-t mt-auto'>
								<button
									onClick={() => openView(b._id)}
									className='flex items-center gap-2 px-3 py-2 border text-blue-600 hover:bg-blue-50 rounded-lg'
								>
									<AiOutlineEye /> Ko'rish
								</button>

								{isBought(b._id) ? (
									<a
										href={`/api/books/pdf/${b._id}`} // NEW endpoint (see below)
										target='_blank'
										rel='noopener noreferrer'
										className='flex items-center gap-2 px-3 py-2 border text-green-600 hover:bg-green-50 rounded-lg'
									>
										<MdDownload /> PDF yuklash
									</a>
								) : (
									<button
										onClick={() => openBuy(b)}
										className='flex items-center gap-2 px-3 py-2 border text-green-600 hover:bg-green-50 rounded-lg'
									>
										<MdShoppingCartCheckout /> Sotib olish
									</button>
								)}
							</div>
						</div>
					))}
				</div>
			)}

			<GetBookById
				isOpen={viewOpen}
				onClose={() => setViewOpen(false)}
				bookId={selectedId}
			/>
			<BuyBooks
				isOpen={buyOpen}
				onClose={() => setBuyOpen(false)}
				book={selectedBook}
			/>
		</div>
	)
}
