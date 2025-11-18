'use client'

import { useState } from 'react'
import AuthForm from '../../../components/authform/AuthForm'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../../../services/userService'

export default function RegisterPage() {
	const navigate = useNavigate()
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)

	const handleRegister = async formData => {
		setLoading(true)
		setError('')

		try {
			const response = await registerUser({
				name: formData.name,
				phone: formData.phone.replace(/\s/g, ''),
				password: formData.password,
			})

			if (response.status === 201) {
				navigate('/login')
			}
		} catch (err) {
			setError(
				err.response?.data?.message ||
					"Ro'yxatdan o'tish muvaffaqiyatli bo'lmadi"
			)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-secondary py-12 px-4'>
			<div className='w-full max-w-md'>
				<div className='bg-white rounded-lg shadow-lg p-8'>
					<h1 className='text-3xl font-bold mb-2 text-center'>
						E-Kitobda ro'yxatdan o'tish
					</h1>
					<p className='text-center text-muted-foreground mb-8'>
						Yangi hisob yarating va kitoblarni o'qishni boshlang
					</p>

					{error && (
						<div className='bg-accent/10 border border-accent text-accent p-4 rounded-lg mb-6'>
							{error}
						</div>
					)}

					<AuthForm
						type='register'
						onSubmit={handleRegister}
						loading={loading}
					/>

					<p className='text-center mt-6 text-muted-foreground'>
						Allaqachon hisobingiz bormi?{' '}
						<a
							href='/login'
							className='text-primary font-semibold hover:underline'
						>
							Kirish
						</a>
					</p>
				</div>
			</div>
		</div>
	)
}
