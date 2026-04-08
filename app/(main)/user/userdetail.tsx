// 'use client'

// import { useEffect, useState } from 'react'
// import Link from 'next/link'
// import { GetAllUserDetail } from '@/api/api'

// interface User {
//   _id: string
//   name?: string
//   email?: string
//   phoneNumber?: string
//   walletAddress?: string
//   createdAt?: string
// }

// export default function UsersDetail() {
//   const [users, setUsers] = useState<User[]>([])
//   const [loading, setLoading] = useState(true)

//   const [page, setPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [search, setSearch] = useState('')

//   const limit = 5

//   const fetchUsers = async () => {
//     setLoading(true)
//     try {
//       const res = await GetAllUserDetail(
//         { page: String(page), limit: String(limit) },
//         { search: search }
//       )

//       setUsers(res.data.users)
//       setTotalPages(res.data.totalPages)
//     } catch (err) {
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchUsers()
//   }, [page, search])

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#001740] flex items-center justify-center">
//         <p className="text-[#ffdb60] text-lg">Loading users...</p>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#001740] p-6">
//       <div className="max-w-6xl mx-auto">

//         <h1 className="text-3xl font-bold mb-8 text-[#fbc816]">
//           User Details
//         </h1>

//         {/* SEARCH */}
//         <div className="mb-8">
//           <input
//             value={search}
//             onChange={(e) => {
//               setPage(1)
//               setSearch(e.target.value)
//             }}
//             placeholder="Search by name, email or phone..."
//             className="w-full md:w-1/3 px-4 py-3 rounded-xl 
//             bg-white text-[#001740] placeholder-gray-400
//             border border-gray-300
//             focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
//           />
//         </div>

//         {/* DESKTOP TABLE */}
//         <div className="hidden md:block overflow-x-auto bg-white rounded-2xl shadow-2xl">
//           <table className="min-w-full">
//             <thead className="bg-[#2417d3] text-white">
//               <tr>
//                 <th className="px-4 py-4">S/N</th>
//                 <th className="px-4 py-4">Wallet Address</th>
//                 <th className="px-4 py-4">Name</th>
//                 <th className="px-4 py-4">Email</th>
//                 <th className="px-4 py-4">Phone</th>
//                 <th className="px-4 py-4">Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {users.map((user, index) => (
//                 <tr
//                   key={user._id}
//                   className="border-t hover:bg-[#ffdb60]/20 transition"
//                 >
//                   <td className="px-4 py-4">
//                     {(page - 1) * limit + index + 1}
//                   </td>
//                   <td className="px-4 py-4 font-medium text-[#001740]">
//                     {user.walletAddress || '—'}
//                   </td>
//                   <td className="px-4 py-4 font-semibold text-[#001740]">
//                     {user.name || '—'}
//                   </td>
//                   <td className="px-4 py-4">
//                     {user.email || '—'}
//                   </td>
//                   <td className="px-4 py-4">
//                     {user.phoneNumber || '—'}
//                   </td>
//                   <td className="px-4 py-4">
//                     <Link
//                       href={`/user/${user._id}`}
//                       className="bg-[#2417d3] text-white px-4 py-2 rounded-xl text-sm 
//                       hover:bg-[#1c12b5] transition"
//                     >
//                       View
//                     </Link>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* MOBILE CARDS */}
//         <div className="md:hidden space-y-4">
//           {users.map((user, index) => (
//             <div
//               key={user._id}
//               className="bg-white rounded-2xl shadow-xl p-5 space-y-2"
//             >
//               <p className="text-sm text-gray-500">
//                 #{(page - 1) * limit + index + 1}
//               </p>

//               <h2 className="text-lg font-semibold text-[#001740]">
//                 {user.name || 'No Name'}
//               </h2>

//               <p className="text-sm">{user.email || 'No Email'}</p>
//               <p className="text-sm">{user.phoneNumber || 'No Phone'}</p>

//               <Link
//                 href={`/user/${user._id}`}
//                 className="inline-block mt-3 bg-[#2417d3] text-white px-4 py-2 rounded-xl text-sm"
//               >
//                 View
//               </Link>
//             </div>
//           ))}
//         </div>

//         {/* PAGINATION */}
//         <div className="flex flex-wrap justify-center gap-3 mt-10">
//           <button
//             disabled={page === 1}
//             onClick={() => setPage((p) => p - 1)}
//             className="px-4 py-2 rounded-xl bg-white disabled:opacity-40"
//           >
//             Previous
//           </button>

//           {Array.from({ length: totalPages }).map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setPage(i + 1)}
//               className={`px-4 py-2 rounded-xl font-semibold transition ${
//                 page === i + 1
//                   ? 'bg-[#fbc816] text-[#001740]'
//                   : 'bg-white'
//               }`}
//             >
//               {i + 1}
//             </button>
//           ))}

//           <button
//             disabled={page === totalPages}
//             onClick={() => setPage((p) => p + 1)}
//             className="px-4 py-2 rounded-xl bg-white disabled:opacity-40"
//           >
//             Next
//           </button>
//         </div>

//         {/* MESSAGE BUTTON */}
//         <div className="mt-12 flex justify-end">
//           <Link
//             href="/message/all"
//             className="bg-[#fbc816] text-[#001740] px-6 py-3 rounded-2xl font-bold 
//             hover:bg-[#ffdb60] transition shadow-lg"
//           >
//             Message
//           </Link>
//         </div>

//       </div>
//     </div>
//   )
// }


'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { GetAllUserDetail, UpdatePrice } from '@/api/api'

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

  // --- GENERAL PRICE MODAL STATE ---
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false)
  const [price, setPrice] = useState<number | ''>('')
  const [updating, setUpdating] = useState(false)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await GetAllUserDetail(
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

  // --- OPEN GENERAL PRICE MODAL ---
  const openPriceModal = () => {
    setPrice('')
    setIsPriceModalOpen(true)
  }

  // --- CALL BACKEND API TO CHANGE PRICE ---
  const updatePrice = async () => {
    if (price === '') return alert('Enter a valid price')
    setUpdating(true)
    try {
      await UpdatePrice({amount: price})// backend API for general price
      alert('Price updated successfully')
      setIsPriceModalOpen(false)
      setPrice('')
    } catch (err) {
      console.error(err)
      alert('Failed to update price')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#001740] flex items-center justify-center">
        <p className="text-[#ffdb60] text-lg">Loading users...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#001740] p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-8 text-[#fbc816]">
          User Details
        </h1>

        {/* SEARCH */}
        <div className="mb-8">
          <input
            value={search}
            onChange={(e) => {
              setPage(1)
              setSearch(e.target.value)
            }}
            placeholder="Search by name, email or phone..."
            className="w-full md:w-1/3 px-4 py-3 rounded-xl 
            bg-white text-[#001740] placeholder-gray-400
            border border-gray-300
            focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
          />
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block overflow-x-auto bg-white rounded-2xl shadow-2xl">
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
                  className="border-t hover:bg-[#ffdb60]/20 transition"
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
                  <td className="px-4 py-4">
                    <Link
                      href={`/user/${user._id}`}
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

              <Link
                href={`/user/${user._id}`}
                className="inline-block mt-3 bg-[#2417d3] text-white px-4 py-2 rounded-xl text-sm"
              >
                View
              </Link>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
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

        {/* BOTTOM BUTTONS */}
        <div className="mt-12 flex justify-end gap-4">
          <Link
            href="/message/all"
            className="bg-[#fbc816] text-[#001740] px-6 py-3 rounded-2xl font-bold 
            hover:bg-[#ffdb60] transition shadow-lg"
          >
            Message
          </Link>

          <button
            onClick={openPriceModal}
            className="bg-green-500 text-white px-6 py-3 rounded-2xl font-bold hover:bg-green-600 transition shadow-lg"
          >
            Change Price
          </button>
        </div>

      </div>

      {/* --- GENERAL PRICE MODAL --- */}
      {isPriceModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold">Change Price</h2>

            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              placeholder="Enter price"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2417d3]"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsPriceModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-300 hover:bg-gray-400 transition"
                disabled={updating}
              >
                Cancel
              </button>
              <button
                onClick={updatePrice}
                className="px-4 py-2 rounded-xl bg-green-500 text-white hover:bg-green-600 transition"
                disabled={updating}
              >
                {updating ? 'Updating...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
