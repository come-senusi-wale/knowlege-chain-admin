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

    // ✅ Trim values
    const trimmedName = name.trim()
    const trimmedQuestionLink = questionLink.trim()
    const trimmedSpreadsheetUrl = spreadsheetUrl.trim()

    // ✅ Validation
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
      alert('Error adding question ❌')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Add New Question
        </h1>

        <div>
          <label className="block text-sm font-semibold text-gray-600">
            Question Name
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. JavaScript Basics"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600">
            Question Link
          </label>
          <input
            required
            value={questionLink}
            onChange={(e) => setQuestionLink(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="https://question-link.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600">
            Spreadsheet URL
          </label>
          <input
            required
            value={spreadsheetUrl}
            onChange={(e) => setSpreadsheetUrl(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="https://docs.google.com/..."
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Add Question'}
        </button>
      </form>
    </div>
  )
}
