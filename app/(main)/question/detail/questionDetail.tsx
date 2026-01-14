// 'use client'

// import { useEffect, useState } from 'react'
// import Link from 'next/link'
// import { GetTestQuestion } from '@/api/api'

// interface Question {
//   _id: string
//   name: string
//   questionLink: string
//   spreadsheetUrl: string 
//   createdAt: string
// }

// export default function QuestionsDetail() {
//   const [questions, setQuestions] = useState<Question[]>([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     GetTestQuestion({page: "1" , limit: "20"})
//       .then((res) => {
//         console.log("datata", res.data)
//         // setQuestions(data:)
//         setLoading(false)
//       })
//       .catch(() => setLoading(false))
//   }, [])

//   if (loading) {
//     return <p className="p-6 text-center">Loading questions...</p>
//   }

//   return (
//     <div className="p-4 md:p-6 max-w-6xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center md:text-left">
//         Available Questions
//       </h1>

//       {/* DESKTOP TABLE */}
//       <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow">
//         <table className="min-w-full border-collapse">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="px-4 py-3 text-left">S/N</th>
//               <th className="px-4 py-3 text-left">Name</th>
//               <th className="px-4 py-3 text-left">Question</th>
//               <th className="px-4 py-3 text-left">Spreadsheet</th>
//               <th className="px-4 py-3 text-left">Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {questions.map((q, index) => (
//               <tr key={q._id} className="border-t hover:bg-gray-50">
//                 <td className="px-4 py-3">{index + 1}</td>
//                 <td className="px-4 py-3 font-medium">{q.name}</td>
//                 <td className="px-4 py-3">
//                   <Link
//                     href={q.questionLink}
//                     target="_blank"
//                     className="text-indigo-600 hover:underline"
//                   >
//                     View
//                   </Link>
//                 </td>
//                 <td className="px-4 py-3">
//                   <Link
//                     href={q.spreadsheetUrl}
//                     target="_blank"
//                     className="text-green-600 hover:underline"
//                   >
//                     Sheet
//                   </Link>
//                 </td>
//                 <td className="px-4 py-3 text-sm text-gray-500">
//                   {new Date(q.createdAt).toLocaleDateString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MOBILE CARDS */}
//       <div className="md:hidden space-y-4">
//         {questions.map((q, index) => (
//           <div
//             key={q._id}
//             className="bg-white rounded-xl shadow p-4 space-y-2"
//           >
//             <p className="text-sm text-gray-500">#{index + 1}</p>

//             <h2 className="text-lg font-semibold text-gray-800">
//               {q.name}
//             </h2>

//             <div className="flex gap-4">
//               <Link
//                 href={q.questionLink}
//                 target="_blank"
//                 className="text-indigo-600 font-medium"
//               >
//                 View Question
//               </Link>

//               <Link
//                 href={q.spreadsheetUrl}
//                 target="_blank"
//                 className="text-green-600 font-medium"
//               >
//                 Spreadsheet
//               </Link>
//             </div>

//             <p className="text-xs text-gray-500">
//               {new Date(q.createdAt).toLocaleDateString()}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* ADD QUESTION BUTTON */}
//       <div className="mt-10 flex justify-center md:justify-end">
//         <Link
//           href="/question"
//           className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:bg-indigo-700 transition"
//         >
//           + Add New Question
//         </Link>
//       </div>
//     </div>
//   )
// }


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

  const limit = 1

  const fetchQuestions = async () => {
    setLoading(true)
    try {
      const res = await GetTestQuestion({
        page: String(page),
        limit: String(limit),
        // search, // 🔍 optional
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
    return <p className="p-6 text-center">Loading questions...</p>
  }

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Available Questions
      </h1>

      {/* 🔍 SEARCH */}
      <div className="mb-6">
        <input
          value={search}
          onChange={(e) => {
            setPage(1)
            setSearch(e.target.value)
          }}
          placeholder="Search by question name..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-4 py-3">S/N</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Question</th>
              <th className="px-4 py-3">Spreadsheet</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {questions.map((q, index) => (
              <tr key={q._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">
                  {(page - 1) * limit + index + 1}
                </td>
                <td className="px-4 py-3 font-medium">{q.name}</td>
                <td className="px-4 py-3">
                  <Link href={q.url} target="_blank" className="text-indigo-600">
                  {q.url}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={q.spreadSheetUrl}
                    target="_blank"
                    className="text-green-600"
                  >
                    {q.spreadSheetUrl}
                  </Link>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  {new Date(q.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden space-y-4">
        {questions.map((q, index) => (
          <div key={q._id} className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">
              #{(page - 1) * limit + index + 1}
            </p>
            <h2 className="font-semibold">{q.name}</h2>

            <div className="flex gap-4 mt-2">
              <Link href={q.url} target="_blank" className="text-indigo-600">
                Question
              </Link>
              <Link
                href={q.spreadSheetUrl}
                target="_blank"
                className="text-green-600"
              >
                Sheet
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* 🔢 PAGINATION */}
      <div className="flex flex-wrap justify-center items-center gap-2 mt-8">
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

      {/* ADD BUTTON */}
      <div className="mt-10 flex justify-end">
        <Link
          href="/question"
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold"
        >
          + Add New Question
        </Link>
      </div>
    </div>
  )
}



