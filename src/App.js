function App() {
	return (
		<div className='min-h-screen bg-background text-foreground'>
			<div className='container mx-auto py-8'>
				<h1 className='text-4xl font-bold text-center mb-6'>
					E-Kitob - Elektron Kutubxona
				</h1>
				<p className='text-center text-lg mb-8'>
					O'zbekistonning eng katta elektron kutubxona platformasiga xush
					kelibsiz!
				</p>
				<div className='max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8'>
					<h2 className='text-2xl font-semibold mb-4 text-center'>
						Bizning afzalliklarimiz
					</h2>
					<ul className='space-y-4'>
						<li className='flex items-center'>
							<span className='mr-2'>📚</span>
							Minglab elektron kitoblar
						</li>
						<li className='flex items-center'>
							<span className='mr-2'>🎯</span>
							Qulay va sodda interfeys
						</li>
						<li className='flex items-center'>
							<span className='mr-2'>📱</span>
							Barcha qurilmalarda ishlash imkoniyati
						</li>
						<li className='flex items-center'>
							<span className='mr-2'>🔒</span>
							Xavfsiz va ishonchli platforma
						</li>
					</ul>
				</div>
			</div>
		</div>
	)
}

export default App
