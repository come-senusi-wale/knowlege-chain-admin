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

      const res = await GetSingleUserDetail({userId: id as string})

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
    return <p className="p-6 text-center">Loading user result...</p>
  }

  if (!user) {
    return <p className="p-6 text-center">User not found</p>
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* USER INFO */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          User Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <Info label="Full Name" value={user.name} />
          <Info label="Email" value={user.email} />
          <Info label="Phone" value={user.phoneNumber} />
          <Info
            label="Wallet Address"
            value={user.walletAddress}
            mono
          />
          <Info
            label="Paid Status"
            value={user.paid ? 'Paid' : 'Not Paid'}
            badge
          />
          <Info
            label="Email Verified"
            value={user.emailOtp?.verified ? 'Verified' : 'Not Verified'}
            badge
          />
        </div>
      </div>

      {/* TEST RESULT TABLE */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Test Result
        </h2>

        {!headers.length ? (
          <p>No test result found</p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="min-w-full border-collapse">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  {headers.map((header, i) => (
                    <th
                      key={i}
                      className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap"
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
                    className="border-t hover:bg-gray-50"
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap"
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
  )
}

/* ---------- Small Reusable Component ---------- */

function Info({
  label,
  value,
  mono,
  badge,
}: {
  label: string
  value: string
  mono?: boolean
  badge?: boolean
}) {
  return (
    <div>
      <p className="text-gray-500 mb-1">{label}</p>
      <p
        className={`${
          mono ? 'font-mono break-all' : ''
        } ${
          badge
            ? 'inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gray-100'
            : 'text-gray-800'
        }`}
      >
        {value}
      </p>
    </div>
  )
}
