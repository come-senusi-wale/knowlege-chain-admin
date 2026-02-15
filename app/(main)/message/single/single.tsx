'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
// import { sendMessageToUser } from '@/api/api' // your API function
import Link from 'next/link'
import { MessageSingleUser } from '@/api/api'

export default function SendMessagePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const userId = searchParams.get('userId') // or use dynamic route [userId]

  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!subject.trim() || !message.trim()) {
      setError('Subject and message are required')
      return
    }

    setLoading(true)
    try {
      await MessageSingleUser({
        userId: userId!,
        subject,
        message,
      })
      setSuccess('Message sent successfully')
      setSubject('')
      setMessage('')
    } catch (err: any) {
      console.error(err)
      setError(err?.response?.data?.message || 'Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Send Message to User
      </h1>

      <Link
        href={`/debteduser`}
        className="inline-block mb-6 text-indigo-600 hover:underline"
      >
        ← Back to User Detail
      </Link>

      {error && (
        <p className="mb-4 text-red-600 font-semibold">{error}</p>
      )}
      {success && (
        <p className="mb-4 text-green-600 font-semibold">{success}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Subject */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">
            Subject
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter subject"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            rows={6}
            placeholder="Enter message to user"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}
