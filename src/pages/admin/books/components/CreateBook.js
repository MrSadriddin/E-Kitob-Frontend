import { useState } from 'react'
import { ClipLoader } from 'react-spinners'
import { formatPrice } from './helper/formatPrice'

export default function CreateBook({ isOpen, onClose, onSave }) {
	const [formData, setFormData] = useState({
		title: '',
		author: '',
		dateBook: '',
		description: '',
		image: '',
		pdfFile: '',
		price: '',
	})
	const [loading, setLoading] = useState(false)

	if (!isOpen) return null

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
	}

	const handlePriceChange = e => {
		const value = e.target.value
		setFormData(prev => ({ ...prev, price: formatPrice(value) }))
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
		if (loading) return
		setLoading(true)
		try {
			await onSave({
				...formData,
				price: parseInt(formData.price.replace(/\s/g, '')),
			})
			setFormData({
				title: '',
				author: '',
				dateBook: '',
				description: '',
				image: '',
				pdfFile: '',
				price: '',
			})
			onClose()
		} catch (error) {
			console.error('Yaratishda xatolik:', error)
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
					✕
				</button>

				<h2 className='text-xl sm:text-2xl font-semibold mb-6 text-center text-gray-900'>
					Yangi kitob qo'shish
				</h2>

				<form onSubmit={handleSubmit} className='space-y-5'>
					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> Sarlavha
						</label>
						<input
							type='text'
							name='title'
							value={formData.title}
							onChange={handleChange}
							placeholder='Jinoyat va Jazo'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> Muallif
						</label>
						<input
							type='text'
							name='author'
							value={formData.author}
							onChange={handleChange}
							placeholder='Fyodor Dostoevskiy'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> Nashr sanasi
						</label>
						<input
							type='text'
							name='dateBook'
							value={formData.dateBook}
							onChange={handleDateChange}
							placeholder='16.01.1867'
							pattern='\d{2}\.\d{2}\.\d{4}'
							title='Sanani shu formatda kiriting: 16.01.1867'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> Narxi (so'm)
						</label>
						<input
							type='text'
							name='price'
							value={formData.price}
							onChange={handlePriceChange}
							placeholder='35 000'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> Tavsif
						</label>
						<textarea
							name='description'
							value={formData.description}
							onChange={handleChange}
							placeholder='Kitob haqida qisqacha tavsif...'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base h-28 resize-none'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> Rasm URL
						</label>
						<input
							type='text'
							name='image'
							value={formData.image}
							onChange={handleChange}
							placeholder='https://kitob-rasmi.jpg'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-1 text-gray-700'>
							<span className='text-red-600'>*</span> PDF fayl URL
						</label>
						<input
							type='text'
							name='pdfFile'
							value={formData.pdfFile}
							onChange={handleChange}
							placeholder='https://kitob.pdf'
							className='w-full border border-gray-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm sm:text-base'
							required
						/>
					</div>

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
									<span>Saqlanmoqda...</span>
								</>
							) : (
								'Saqlash'
							)}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}
