'use client'

import { useEffect, useState } from 'react'
import { GetSingleUserDetail } from '@/api/api'
import { useParams } from 'next/navigation'

type User = {
  _id: string
  name: string
  email: string
  phoneNumber: string
  walletAddress: string
  paid: boolean
  createdAt: string
  emailOtp?: {
    verified: boolean
  }
}

export default function UserResultPage() {
  const { id } = useParams()

  const [user, setUser] = useState<User | null>(null)
  const [headers, setHeaders] = useState<string[]>([])
  const [rows, setRows] = useState<string[][]>([])
  const [loading, setLoading] = useState(true)

  const fetchUserResult = async () => {
    try {
      setLoading(true)

      const res = await GetSingleUserDetail({ userId: id as string })

      const { user, testResult } = res.data

      setUser(user)

      if (testResult?.length > 0) {
        setHeaders(testResult[0])
        setRows(testResult.slice(1))
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) fetchUserResult()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#001740] flex items-center justify-center">
        <p className="text-[#ffdb60] text-lg">Loading user result...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#001740] flex items-center justify-center">
        <p className="text-white">User not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#001740] p-6">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* USER INFO */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-[#001740] border-b pb-3 border-[#fbc816]">
            User Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <Info label="Full Name" value={user.name} />
            <Info label="Email" value={user.email} />
            <Info label="Phone" value={user.phoneNumber} />
            <Info label="Wallet Address" value={user.walletAddress} mono />
            <Info
              label="Paid Status"
              value={user.paid ? 'Paid' : 'Not Paid'}
              badge
              highlight={user.paid}
            />
            <Info
              label="Email Verified"
              value={user.emailOtp?.verified ? 'Verified' : 'Not Verified'}
              badge
              highlight={user.emailOtp?.verified}
            />
          </div>
        </div>

        {/* TEST RESULT TABLE */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-[#fbc816]">
            Test Result
          </h2>

          {!headers.length ? (
            <p className="text-white">No test result found</p>
          ) : (
            <div className="overflow-x-auto bg-white rounded-2xl shadow-2xl">
              <table className="min-w-full border-collapse">
                <thead className="bg-[#2417d3] text-white">
                  <tr>
                    {headers.map((header, i) => (
                      <th
                        key={i}
                        className="px-5 py-4 text-left text-sm font-semibold whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="border-t hover:bg-[#ffdb60]/20 transition"
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="px-5 py-4 text-sm text-[#001740] whitespace-nowrap"
                        >
                          {cell || '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

/* ---------- Styled Info Component ---------- */

function Info({
  label,
  value,
  mono,
  badge,
  highlight,
}: {
  label: string
  value: string
  mono?: boolean
  badge?: boolean
  highlight?: boolean
}) {
  return (
    <div>
      <p className="text-gray-500 mb-2 text-xs uppercase tracking-wide">
        {label}
      </p>

      <p
        className={`
          ${mono ? 'font-mono break-all text-[#001740]' : ''}
          ${
            badge
              ? `inline-block px-4 py-1 rounded-full text-xs font-semibold 
                 ${
                   highlight
                     ? 'bg-[#fbc816] text-[#001740]'
                     : 'bg-gray-200 text-gray-700'
                 }`
              : 'text-[#001740] font-medium'
          }
        `}
      >
        {value}
      </p>
    </div>
  )
}
