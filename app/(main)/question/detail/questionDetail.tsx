'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { GetTestQuestion } from '@/api/api'

interface Question {
  _id: string
  name: string
  url: string
  spreadSheetUrl: string
  createdAt: string
}

export default function QuestionsDetail() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')

  const limit = 10

  const fetchQuestions = async () => {
    setLoading(true)
    try {
      const res = await GetTestQuestion({
        page: String(page),
        limit: String(limit),
      })

      setQuestions(res.data.Questions)
      setTotalPages(res.data.totalPages)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuestions()
  }, [page, search])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#001740] flex items-center justify-center">
        <p className="text-[#ffdb60] text-lg font-semibold">Loading questions...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#001740] p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-[#ffdb60] border-b pb-3 border-[#fbc816]">
          Available Questions
        </h1>

        {/* SEARCH */}
        <div className="mb-6">
          <input
            value={search}
            onChange={(e) => {
              setPage(1)
              setSearch(e.target.value)
            }}
            placeholder="Search by question name..."
            className="w-full md:w-1/3 px-4 py-3 rounded-xl 
              bg-white text-[#001740] placeholder-gray-400
              border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
          />
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block overflow-x-auto bg-white rounded-2xl shadow-2xl">
          <table className="min-w-full">
            <thead className="bg-[#2417d3] text-white">
              <tr>
                <th className="px-4 py-4">S/N</th>
                <th className="px-4 py-4">Name</th>
                <th className="px-4 py-4">Question</th>
                <th className="px-4 py-4">Spreadsheet</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Result</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q, index) => (
                <tr key={q._id} className="border-t hover:bg-[#ffdb60]/20 transition">
                  <td className="px-4 py-4">{(page - 1) * limit + index + 1}</td>
                  <td className="px-4 py-4 font-medium text-[#001740]">{q.name}</td>
                  <td className="px-4 py-4">
                    <Link href={q.url} target="_blank" className="text-[#2417d3] hover:underline">
                      {q.url}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link href={q.spreadSheetUrl} target="_blank" className="text-[#fbc816] hover:underline">
                      {q.spreadSheetUrl}
                    </Link>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    {new Date(q.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      href={`/result?spreadsheetId=${q.spreadSheetUrl}`}
                      className="bg-[#2417d3] text-white px-4 py-2 rounded-xl text-sm hover:bg-[#1c12b5] transition"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden space-y-4">
          {questions.map((q, index) => (
            <div key={q._id} className="bg-white p-5 rounded-2xl shadow-xl space-y-2">
              <p className="text-sm text-gray-500">#{(page - 1) * limit + index + 1}</p>
              <h2 className="text-lg font-semibold text-[#001740]">{q.name}</h2>
              <div className="flex flex-col gap-2">
                <Link href={q.url} target="_blank" className="text-[#2417d3] hover:underline">
                  Question
                </Link>
                <Link href={`/result?spreadsheetId=${q.spreadSheetUrl}`} className="text-[#fbc816] hover:underline">
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 rounded-xl bg-white disabled:opacity-40"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                page === i + 1 ? 'bg-[#fbc816] text-[#001740]' : 'bg-white'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 rounded-xl bg-white disabled:opacity-40"
          >
            Next
          </button>
        </div>

        {/* ADD BUTTON */}
        <div className="mt-10 flex justify-end">
          <Link
            href="/question"
            className="bg-[#2417d3] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-[#1c12b5] transition shadow-lg"
          >
            + Add New Question
          </Link>
        </div>
      </div>
    </div>
  )
}



