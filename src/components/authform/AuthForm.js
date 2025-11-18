'use client'

import { useState } from 'react'

export default function AuthForm({ type, onSubmit, loading }) {
	const [formData, setFormData] = useState({
		name: '',
		phone: '',
		password: '',
		password_confirm: '',
	})
	const [errors, setErrors] = useState({})

	const formatUzbekNumber = value => {
		const cleaned = value.replace(/\D/g, '').slice(0, 9)

		const match = cleaned.match(/(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})/)
		if (!match) return ''
		let formatted = ''
		if (match[1]) formatted = match[1]
		if (match[2]) formatted += ' ' + match[2]
		if (match[3]) formatted += ' ' + match[3]
		if (match[4]) formatted += ' ' + match[4]

		return formatted.trim()
	}

	const handleChange = e => {
		const { name, value } = e.target

		if (name === 'phone') {
			const formatted = formatUzbekNumber(value)
			setFormData(prev => ({ ...prev, phone: formatted }))

			if (errors.phone) {
				setErrors(prev => ({ ...prev, phone: '' }))
			}
		} else {
			setFormData(prev => ({ ...prev, [name]: value }))

			if (errors[name]) {
				setErrors(prev => ({ ...prev, [name]: '' }))
			}
		}
	}

	const validateForm = () => {
		const newErrors = {}

		if (type === 'register' && !formData.name.trim()) {
			newErrors.name = 'Ism talab qilinadi'
		}

		if (!formData.phone.trim()) {
			newErrors.phone = 'Telefon raqam talab qilinadi'
		} else if (!/^\+?[0-9]{9,}$/.test(formData.phone.replace(/\D/g, ''))) {
			newErrors.phone = "Noto'g'ri telefon raqam"
		}

		if (!formData.password) {
			newErrors.password = 'Parol talab qilinadi'
		} else if (formData.password.length < 6) {
			newErrors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak"
		}

		if (
			type === 'register' &&
			formData.password !== formData.password_confirm
		) {
			newErrors.password_confirm = 'Parollar mos kelmadi'
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = e => {
		e.preventDefault()

		if (!validateForm()) {
			return
		}

		if (type === 'login') {
			onSubmit({
				phone: formData.phone,
				password: formData.password,
			})
		} else {
			onSubmit({
				name: formData.name,
				phone: formData.phone,
				password: formData.password,
			})
		}
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-4'>
			{type === 'register' && (
				<div>
					<label className='block text-sm font-semibold mb-2'>Ism</label>
					<input
						type='text'
						name='name'
						value={formData.name}
						onChange={handleChange}
						placeholder='Ismingizni kiriting'
						className='w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
					/>
					{errors.name && (
						<p className='text-accent text-sm mt-1'>{errors.name}</p>
					)}
				</div>
			)}

			<div>
				<label className='block text-sm font-semibold mb-2'>
					Telefon raqam
				</label>

				<div className='flex items-center border border-border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary'>
					<span className='px-3 py-2 bg-gray-100 text-gray-600 select-none'>
						+998
					</span>

					<input
						type='tel'
						name='phone'
						value={formData.phone}
						onChange={handleChange}
						placeholder='90 123 45 67'
						maxLength={12}
						className='flex-1 px-3 py-2 focus:outline-none'
					/>
				</div>

				{errors.phone && (
					<p className='text-accent text-sm mt-1'>{errors.phone}</p>
				)}
			</div>

			<div>
				<label className='block text-sm font-semibold mb-2'>Parol</label>
				<input
					type='password'
					name='password'
					value={formData.password}
					onChange={handleChange}
					placeholder='Parolingizni kiriting'
					className='w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
				/>
				{errors.password && (
					<p className='text-accent text-sm mt-1'>{errors.password}</p>
				)}
			</div>

			{type === 'register' && (
				<div>
					<label className='block text-sm font-semibold mb-2'>
						Parolni tasdiqlang
					</label>
					<input
						type='password'
						name='password_confirm'
						value={formData.password_confirm}
						onChange={handleChange}
						placeholder='Parolingizni qayta kiriting'
						className='w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
					/>
					{errors.password_confirm && (
						<p className='text-red-800 text-sm mt-1'>
							{errors.password_confirm}
						</p>
					)}
				</div>
			)}

			<button
				type='submit'
				disabled={loading}
				className='w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 transition'
			>
				{loading
					? 'Kutilmoqda...'
					: type === 'login'
					? 'Kirish'
					: "Ro'yxatdan o'tish"}
			</button>
		</form>
	)
}
