'use client'

import { useState } from 'react'

export default function Newsletter() {
	const [email, setEmail] = useState('')
	const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setStatus('idle')
		
		try {
			const response = await fetch('/api/newsletter', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ email }),
			})

			const result = await response.json()

			if (response.ok) {
				setStatus('success')
				setEmail('')
			} else {
				setStatus('error')
			}
		} catch (error) {
			setStatus('error')
		}
	}

	return (
		<section className="section-padding bg-gray-100">
			<div className="max-w-3xl mx-auto container-padding text-center">
				<h2 className="heading-lg text-gray-900 mb-4">Stay in the loop</h2>
				<p className="body-md text-gray-600 mb-6">
					Monthly updates for donors and volunteers: progress, needs, and upcoming opportunities.
				</p>
				<form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
					<input
						type="email"
						autoComplete="email"
						aria-label="Email address"
						placeholder="you@example.com"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
						className="w-full sm:w-80"
					/>
					<button type="submit" className="btn-primary">
						Subscribe
					</button>
				</form>
				{status === 'success' && (
					<p className="text-green-600 mt-3">Thanks! You’re subscribed.</p>
				)}
				{status === 'error' && (
					<p className="text-red-600 mt-3">Something went wrong. Please try again.</p>
				)}
			</div>
		</section>
	)
}


