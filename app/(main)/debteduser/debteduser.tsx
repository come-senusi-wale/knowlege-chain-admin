'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { GetAllDebtedUserDetail } from '@/api/api'

interface User {
  _id: string
  name?: string
  email?: string
  phoneNumber?: string
  walletAddress?: string
  createdAt?: string
}

export default function DebtedUsersDetail() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')

  const limit = 5

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await GetAllDebtedUserDetail(
        { page: String(page), limit: String(limit) },
        { search: search }
      )

      setUsers(res.data.users)
      setTotalPages(res.data.totalPages)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [page, search])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#001740]">
        <p className="text-[#ffdb60] text-lg">Loading users...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 bg-[#001740]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-[#ffdb60] border-b pb-3 border-[#fbc816]">
          Debted Users
        </h1>

        {/* SEARCH */}
        <div className="mb-6">
          <input
            value={search}
            onChange={(e) => {
              setPage(1)
              setSearch(e.target.value)
            }}
            placeholder="Search by name, email or phone..."
            className="w-full md:w-1/3 px-4 py-3 rounded-xl 
              border border-gray-300 bg-white text-[#001740] 
              focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
          />
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block overflow-x-auto bg-white rounded-2xl shadow-xl">
          <table className="min-w-full">
            <thead className="bg-[#2417d3] text-white">
              <tr>
                <th className="px-4 py-4">S/N</th>
                <th className="px-4 py-4">Wallet Address</th>
                <th className="px-4 py-4">Name</th>
                <th className="px-4 py-4">Email</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user._id}
                  className="border-t hover:bg-[#ffdb60]/10 transition"
                >
                  <td className="px-4 py-4">{(page - 1) * limit + index + 1}</td>
                  <td className="px-4 py-4 font-medium text-[#001740]">
                    {user.walletAddress || '—'}
                  </td>
                  <td className="px-4 py-4 font-semibold text-[#001740]">
                    {user.name || '—'}
                  </td>
                  <td className="px-4 py-4">{user.email || '—'}</td>
                  <td className="px-4 py-4">{user.phoneNumber || '—'}</td>
                  <td className="px-4 py-4 flex gap-2">
                    <Link
                      href={`/user/${user._id}`}
                      className="bg-[#2417d3] text-white px-4 py-2 rounded-xl text-sm hover:bg-[#1c12b5] transition"
                    >
                      View
                    </Link>
                    <Link
                      href={`/message/single?userId=${user._id}`}
                      className="bg-[#fbc816] text-[#001740] px-4 py-2 rounded-xl text-sm hover:bg-[#ffdb60] transition"
                    >
                      Message
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden space-y-4">
          {users.map((user, index) => (
            <div
              key={user._id}
              className="bg-white rounded-2xl shadow-xl p-5 space-y-2"
            >
              <p className="text-sm text-gray-500">
                #{(page - 1) * limit + index + 1}
              </p>

              <h2 className="text-lg font-semibold text-[#001740]">
                {user.name || 'No Name'}
              </h2>

              <p className="text-sm">{user.email || 'No Email'}</p>
              <p className="text-sm">{user.phoneNumber || 'No Phone'}</p>

              <div className="flex gap-3 mt-3">
                <Link
                  href={`/user/${user._id}`}
                  className="flex-1 bg-[#2417d3] text-white px-4 py-2 rounded-xl text-sm text-center hover:bg-[#1c12b5]"
                >
                  View
                </Link>

                <Link
                  href={`/message/single?userId=${user._id}`}
                  className="flex-1 bg-[#fbc816] text-[#001740] px-4 py-2 rounded-xl text-sm text-center hover:bg-[#ffdb60]"
                >
                  Message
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

