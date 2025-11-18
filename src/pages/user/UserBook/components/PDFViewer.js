// components/PDFViewer.jsx
import { useState, useEffect, useMemo } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import {
	MdClose,
	MdZoomIn,
	MdZoomOut,
	MdChevronLeft,
	MdChevronRight,
} from 'react-icons/md'
import { PuffLoader } from 'react-spinners'
import { getOwnBooksRead } from '../../../../services/bookService'

// PDF worker yo‘li
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

export default function PDFViewer({ isOpen, onClose }) {
	const [numPages, setNumPages] = useState(null)
	const [pageNumber, setPageNumber] = useState(1)
	const [scale, setScale] = useState(1)
	const [pdfData, setPdfData] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		if (!isOpen) return

		const fetchPDF = async () => {
			setLoading(true)
			try {
				const res = await getOwnBooksRead()
				setPdfData(new Uint8Array(res))
			} catch (error) {
				console.error('PDF yuklashda xatolik:', error)
				alert('PDF yuklanmadi. Iltimos, qayta urining.')
			} finally {
				setLoading(false)
			}
		}

		fetchPDF()
	}, [isOpen])

	const onDocumentLoadSuccess = ({ numPages }) => {
		setNumPages(numPages)
		setPageNumber(1)
	}

	const memoizedFile = useMemo(
		() => (pdfData ? { data: pdfData } : null),
		[pdfData]
	)

	if (!isOpen) return null

	return (
		<div className='fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-2 sm:p-6'>
			{/* Toolbar */}
			<div className='w-full max-w-full bg-white/95 rounded-t-2xl shadow-lg px-4 py-3 flex items-center justify-between border-b border-gray-200'>
				<div className='flex items-center gap-2'>
					<button
						onClick={() => setScale(s => Math.max(0.6, s - 0.2))}
						className='p-2 hover:bg-gray-100 rounded-full transition'
					>
						<MdZoomOut size={22} />
					</button>
					<span className='text-sm font-medium text-gray-700'>
						{Math.round(scale * 100)}%
					</span>
					<button
						onClick={() => setScale(s => Math.min(2.0, s + 0.2))}
						className='p-2 hover:bg-gray-100 rounded-full transition'
					>
						<MdZoomIn size={22} />
					</button>
				</div>

				<div className='text-gray-600 text-sm'>
					Sahifa {pageNumber} / {numPages || '...'}
				</div>

				<button
					onClick={onClose}
					className='p-2 rounded-full hover:bg-red-100 text-red-600 transition'
				>
					<MdClose size={22} />
				</button>
			</div>

			{/* PDF Content */}
			<div className='w-full max-w-full bg-white rounded-b-2xl shadow-xl flex-1 overflow-auto flex items-center justify-center p-4'>
				{loading ? (
					<div className='flex flex-col items-center justify-center h-[80vh]'>
						<PuffLoader size={70} />
						<p className='mt-4 text-gray-500'>PDF yuklanmoqda...</p>
					</div>
				) : pdfData ? (
					<div className='flex flex-col items-center'>
						<Document
							file={memoizedFile}
							onLoadSuccess={onDocumentLoadSuccess}
							loading={<div>Yuklanmoqda...</div>}
							error={<div>PDF ochilmadi.</div>}
						>
							<Page
								pageNumber={pageNumber}
								scale={scale}
								renderTextLayer={false}
								renderAnnotationLayer={false}
								className='shadow-lg rounded-md bg-gray-50'
							/>
						</Document>

						{/* Navigation */}
						<div className='flex items-center gap-6 mt-6'>
							<button
								onClick={() => setPageNumber(p => Math.max(1, p - 1))}
								disabled={pageNumber <= 1}
								className='p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition disabled:opacity-40 disabled:cursor-not-allowed'
							>
								<MdChevronLeft size={22} />
							</button>
							<button
								onClick={() => setPageNumber(p => Math.min(numPages, p + 1))}
								disabled={pageNumber >= numPages}
								className='p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition disabled:opacity-40 disabled:cursor-not-allowed'
							>
								<MdChevronRight size={22} />
							</button>
						</div>
					</div>
				) : (
					<div className='text-center text-red-600'>PDF yuklanmadi.</div>
				)}
			</div>
		</div>
	)
}
