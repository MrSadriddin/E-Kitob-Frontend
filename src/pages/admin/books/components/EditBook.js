import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'
import { formatPrice } from './helper/formatPrice'

export default function EditBook({ isOpen, onClose, onUpdate, book }) {
	const [formData, setFormData] = useState(book || {})
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		if (book) {
			setFormData({
				...book,
				// price ni toza raqam sifatida saqlaymiz
				price: book.price || 0,
			})
		}
	}, [book])

	if (!isOpen) return null

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
	}

	// Yangi handlePriceChange: faqat raqamlar, format faqat ko'rish uchun
	const handlePriceChange = e => {
		let value = e.target.value.replace(/\D/g, '') // faqat raqamlar
		if (value === '') value = '0'
		setFormData(prev => ({ ...prev, price: parseInt(value, 10) }))
	}

	const handleDateChange = e => {
		let value = e.target.value.replace(/\D/g, '')

		if (value.length > 2 && value.length <= 4) {
			value = value.slice(0, 2) + '.' + value.slice(2)
		} else if (value.length > 4) {
			value = `${value.slice(0, 2)}.${value.slice(2, 4)}.${value.slice(4, 8)}`
		}

		if (value.length > 10) value = value.slice(0, 10)
		setFormData(prev => ({ ...prev, dateBook: value }))
	}

	const handleSubmit = async e => {
		e.preventDefault()
		setLoading(true)
		try {
			const updatedData = {
				...formData,
				price: Number(formData.price), // endi toza raqam
			}
			await onUpdate(updatedData)
			onClose()
		} catch (error) {
			console.error('Yangilashda xatolik:', error)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4'>
			<div className='bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-5 sm:p-8 max-h-[90vh] overflow-y-auto relative'>
				<button
					onClick={onClose}
					className='absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full text-black transition-all duration-200'
				>
					X
				</button>

				<h2 className='text-xl sm:text-2xl font-semibold mb-6 text-center text-gray-900'>
					Kitobni tahrirlash
				</h2>

				<form onSubmit={handleSubmit} className='space-y-5'>
					{/* Nom */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							Kitob nomi
						</label>
						<input
							type='text'
							name='title'
							value={formData.title || ''}
							onChange={handleChange}
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500'
							required
						/>
					</div>

					{/* Muallif */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							Muallif
						</label>
						<input
							type='text'
							name='author'
							value={formData.author || ''}
							onChange={handleChange}
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500'
							required
						/>
					</div>

					{/* Nashr sanasi */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							Nashr sanasi
						</label>
						<input
							type='text'
							name='dateBook'
							value={formData.dateBook || ''}
							onChange={handleDateChange}
							placeholder='dd.mm.yyyy'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500'
							required
						/>
					</div>

					{/* Narx – faqat formatlangan ko'rinish */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							Narxi (so'm)
						</label>
						<input
							type='text'
							name='price'
							value={formatPrice(formData.price)} // faqat ko'rish uchun
							onChange={handlePriceChange}
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500'
							placeholder='0'
							required
						/>
					</div>

					{/* Tavsif */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							Tavsif
						</label>
						<textarea
							name='description'
							rows='4'
							value={formData.description || ''}
							onChange={handleChange}
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none'
						/>
					</div>

					{/* Rasm */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							Rasm URL
						</label>
						<input
							type='text'
							name='image'
							value={formData.image || ''}
							onChange={handleChange}
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500'
						/>
					</div>

					{/* PDF */}
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							PDF fayl URL
						</label>
						<input
							type='text'
							name='pdfFile'
							value={formData.pdfFile || ''}
							onChange={handleChange}
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500'
						/>
					</div>

					{/* Tugmalar */}
					<div className='flex justify-end gap-3 pt-4'>
						<button
							type='button'
							onClick={onClose}
							className='px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200'
							disabled={loading}
						>
							Bekor qilish
						</button>
						<button
							type='submit'
							className='block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-center flex items-center justify-center gap-2 min-w-[120px]'
							disabled={loading}
						>
							{loading ? (
								<>
									<ClipLoader size={18} color='#fff' />
									<span>Yangilanmoqda...</span>
								</>
							) : (
								'Yangilash'
							)}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}
