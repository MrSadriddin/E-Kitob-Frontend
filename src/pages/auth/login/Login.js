'use client'

import { useState } from 'react'
import AuthForm from '../../../components/authform/AuthForm'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../../../services/userService'
import { useAuth } from '../../../context/AuthContext'

export default function LoginPage() {
	const navigate = useNavigate()
	const { login } = useAuth()
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)

	const handleLogin = async formData => {
		setLoading(true)
		setError('')

		try {
			const response = await loginUser({
				phone: formData.phone.replace(/\s/g, ''),
				password: formData.password,
			})

			await login(response.user)

			if (response.user.role === 'admin') {
				navigate('/admin/dashboard')
			} else {
				navigate('/user/dashboard')
			}
		} catch (err) {
			setError(err.response?.data?.error || "Kirish muvaffaqiyatli bo'lmadi")
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-secondary py-12 px-4'>
			<div className='w-full max-w-md'>
				<div className='bg-white rounded-lg shadow-lg p-8'>
					<h1 className='text-3xl font-bold mb-2 text-center'>
						E-Kitobga kirish
					</h1>
					<p className='text-center text-muted-foreground mb-8'>
						Telefon raqam va parol bilan kirish
					</p>

					{error && (
						<div className='bg-accent/10 border border-accent text-accent p-4 rounded-lg mb-6'>
							{error}
						</div>
					)}

					<AuthForm type='login' onSubmit={handleLogin} loading={loading} />

					<p className='text-center mt-6 text-muted-foreground'>
						Hisobingiz yo'qmi?{' '}
						<a
							href='/register'
							className='text-primary font-semibold hover:underline'
						>
							Ro'yxatdan o'tish
						</a>
					</p>
				</div>
			</div>
		</div>
	)
}
