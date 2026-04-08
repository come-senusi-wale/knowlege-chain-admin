'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { GetResultDetail } from '@/api/api'

export default function TestResultsPage() {
  const searchParams = useSearchParams()
  const spreadsheetId = searchParams.get('spreadsheetId')

  const [headers, setHeaders] = useState<string[]>([])
  const [rows, setRows] = useState<string[][]>([])
  const [loading, setLoading] = useState(true)

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const limit = 10

  const fetchResults = async () => {
    try {
      setLoading(true)
      const res = await GetResultDetail(
        { page: String(page), limit: String(limit) },
        { spreadsheetId: spreadsheetId! }
      )

      const tableData = res.data.data

      if (tableData.length > 0) {
        setHeaders(tableData[0])
        setRows(tableData.slice(1))
      } else {
        setHeaders([])
        setRows([])
      }

      setTotalPages(res.data.totalPages)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchResults()
  }, [page])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#001740]">
        <p className="text-[#ffdb60] text-lg">Loading results...</p>
      </div>
    )
  }

  if (!headers.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#001740]">
        <p className="text-[#ffdb60] text-lg">No results found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 bg-[#001740]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-[#ffdb60] border-b pb-3 border-[#fbc816]">
          Test Results
        </h1>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white rounded-2xl shadow-xl">
          <table className="min-w-full border-collapse">
            <thead className="bg-[#2417d3] text-white">
              <tr>
                {headers.map((header, index) => (
                  <th
                    key={index}
                    className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t hover:bg-[#ffdb60]/10">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-3 text-sm text-[#001740] whitespace-nowrap"
                    >
                      {cell || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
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
                page === i + 1
                  ? 'bg-[#fbc816] text-[#001740]'
                  : 'bg-white'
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
      </div>
    </div>
  )
}

