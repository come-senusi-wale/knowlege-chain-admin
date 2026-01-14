// 'use client'

// import { useEffect, useState } from 'react'
// import Link from 'next/link'
// import { GetAllUserDetail } from '@/api/api'

// interface User {
//   _id: string
//   name: string
//   email: string
//   phone: string
// }

// export default function UsersDetail() {
//   const [users, setUsers] = useState<User[]>([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     GetAllUserDetail({page: "1", limit: "2"})
//       .then((res) => {
//         console.log("resss", res)
//         // setUsers(res)
//         setLoading(false)
//       })
//       .catch(() => setLoading(false))
//   }, [])

//   if (loading) {
//     return <p className="text-center p-6">Loading users...</p>
//   }

//   return (
//     <div className="p-4 md:p-6 max-w-6xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6 text-gray-800">
//         User Details
//       </h1>

//       {/* DESKTOP TABLE */}
//       <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow">
//         <table className="min-w-full border-collapse">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="px-4 py-3 text-left">S/N</th>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Email</th>
//               <th className="px-4 py-3 text-left">Phone</th>
//               <th className="px-4 py-3 text-left">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {users.map((user, index) => (
//               <tr
//                 key={user._id}
//                 className="border-t hover:bg-gray-50"
//               >
//                 <td className="px-4 py-3">{index + 1}</td>
//                 <td className="px-4 py-3 font-medium">{user.name}</td>
//                 <td className="px-4 py-3">{user.email}</td>
//                 <td className="px-4 py-3">{user.phone}</td>
//                 <td className="px-4 py-3">
//                   <Link
//                     href={`/admin/users/${user._id}`}
//                     className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition"
//                   >
//                     View Details
//                   </Link>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MOBILE CARDS */}
//       <div className="md:hidden space-y-4">
//         {users.map((user, index) => (
//           <div
//             key={user._id}
//             className="bg-white rounded-xl shadow p-4 space-y-2"
//           >
//             <p className="text-sm text-gray-500">
//               #{index + 1}
//             </p>

//             <h2 className="text-lg font-semibold text-gray-800">
//               {user.name}
//             </h2>

//             <p className="text-sm text-gray-600">{user.email}</p>
//             <p className="text-sm text-gray-600">{user.phone}</p>

//             <Link
//               href={`/admin/users/${user._id}`}
//               className="inline-block mt-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
//             >
//               View Details
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { GetAllUserDetail } from '@/api/api'

interface User {
  _id: string
  name?: string
  email?: string
  phoneNumber?: string
  walletAddress?: string
  createdAt?: string
}

export default function UsersDetail() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')

  const limit = 5

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await GetAllUserDetail({
        page: String(page),
        limit: String(limit),
        // search, // 🔍 backend should support this
      })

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
    return <p className="text-center p-6">Loading users...</p>
  }

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        User Details
      </h1>

      {/* 🔍 SEARCH */}
      <div className="mb-6">
        <input
          value={search}
          onChange={(e) => {
            setPage(1)
            setSearch(e.target.value)
          }}
          placeholder="Search by name, email or phone..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-3">S/N</th>
              <th className="px-4 py-3">Wallet Address</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">
                  {(page - 1) * limit + index + 1}
                </td>
                <td className="px-4 py-3 font-medium">
                  {user.walletAddress || '—'}
                </td>
                <td className="px-4 py-3 font-medium">
                  {user.name || '—'}
                </td>
                <td className="px-4 py-3">
                  {user.email || '—'}
                </td>
                <td className="px-4 py-3">
                  {user.phoneNumber || '—'}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/users/${user._id}`}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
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
        {users.map((user, index) => (
          <div
            key={user._id}
            className="bg-white rounded-xl shadow p-4 space-y-2"
          >
            <p className="text-sm text-gray-500">
              #{(page - 1) * limit + index + 1}
            </p>

            <h2 className="text-lg font-semibold">
              {user.name || 'No Name'}
            </h2>

            <p className="text-sm">{user.email || 'No Email'}</p>
            <p className="text-sm">{user.phoneNumber || 'No Phone'}</p>

            <Link
              href={`/admin/users/${user._id}`}
              className="inline-block mt-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              View
            </Link>
          </div>
        ))}
      </div>

      {/* 🔢 PAGINATION */}
      <div className="flex flex-wrap justify-center gap-2 mt-8">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-4 py-2 rounded ${
              page === i + 1
                ? 'bg-indigo-600 text-white'
                : 'border'
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  )
}

