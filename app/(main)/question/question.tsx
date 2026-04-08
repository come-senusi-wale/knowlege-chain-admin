'use client'

import { AddTestQuestion } from '@/api/api'
import { useState } from 'react'

export default function AddQuestion() {
  const [name, setName] = useState('')
  const [questionLink, setQuestionLink] = useState('')
  const [spreadsheetUrl, setSpreadsheetUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedQuestionLink = questionLink.trim()
    const trimmedSpreadsheetUrl = spreadsheetUrl.trim()

    if (!trimmedName || !trimmedQuestionLink || !trimmedSpreadsheetUrl) {
      alert('All fields are required ❌')
      return
    }

    setLoading(true)
    try {
      await AddTestQuestion({
        name: trimmedName,
        testUrl: trimmedQuestionLink,
        spreadsheetUrl: trimmedSpreadsheetUrl,
      })

      alert('Question added successfully ✅')
      setName('')
      setQuestionLink('')
      setSpreadsheetUrl('')
    } catch (err) {
      console.error(err)
      alert('Error adding question ❌')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#001740] flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-[#f5f5f5] rounded-2xl shadow-2xl p-6 space-y-6"
      >
        <h1 className="text-2xl font-bold text-center text-[#001740]">
          Add New Question
        </h1>

        <div>
          <label className="block text-sm font-semibold text-[#001740] mb-1">
            Question Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. JavaScript Basics"
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#001740] mb-1">
            Question Link
          </label>
          <input
            value={questionLink}
            onChange={(e) => setQuestionLink(e.target.value)}
            placeholder="https://question-link.com"
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#001740] mb-1">
            Spreadsheet URL
          </label>
          <input
            value={spreadsheetUrl}
            onChange={(e) => setSpreadsheetUrl(e.target.value)}
            placeholder="https://docs.google.com/..."
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-[#2417d3] text-white py-2 rounded-2xl font-semibold hover:bg-[#1c12b5] transition disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Add Question'}
        </button>
      </form>
    </div>
  )
}
