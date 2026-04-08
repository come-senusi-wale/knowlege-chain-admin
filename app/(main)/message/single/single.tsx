'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { MessageSingleUser } from '@/api/api'

export default function SendMessagePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const userId = searchParams.get('userId')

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
    <div className="min-h-screen bg-[#001740] p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold mb-6 text-[#001740] border-b pb-3 border-[#fbc816]">
          Send Message to User
        </h1>

        <Link
          href={`/debteduser`}
          className="inline-block mb-6 text-[#2417d3] font-medium hover:text-[#1c12b5] transition"
        >
          ← Back to User Detail
        </Link>

        {error && (
          <p className="mb-4 px-4 py-2 rounded-xl bg-red-100 text-red-600 font-semibold">
            {error}
          </p>
        )}

        {success && (
          <p className="mb-4 px-4 py-2 rounded-xl bg-[#fbc816]/20 text-[#001740] font-semibold">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Subject */}
          <div>
            <label className="block mb-2 font-semibold text-[#001740]">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 rounded-xl 
              border border-gray-300 
              bg-white text-[#001740] 
              focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
              placeholder="Enter subject"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 font-semibold text-[#001740]">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 rounded-xl 
              border border-gray-300 
              bg-white text-[#001740]
              focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
              placeholder="Enter message to user"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2417d3] text-white px-6 py-3 rounded-2xl font-semibold 
            hover:bg-[#1c12b5] transition-all duration-300 
            hover:shadow-lg hover:shadow-[#2417d3]/40
            disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>

      </div>
    </div>
  )
}
