'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

interface UserDetail {
  name: string
  email: string
  phone: string
  createdAt: string
  hasTakenTest: boolean
}

export default function UserDetailPage() {
  const { id } = useParams()
  const [user, setUser] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/admin/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <p className="p-6">Loading...</p>
  if (!user) return <p className="p-6">User not found</p>

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">
          User Information
        </h1>

        <div>
          <p className="text-sm text-gray-500">Name</p>
          <p className="font-medium">{user.name}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Email</p>
          <p className="font-medium">{user.email}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Phone</p>
          <p className="font-medium">{user.phone}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Test Status</p>
          <p
            className={`font-semibold ${
              user.hasTakenTest
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            {user.hasTakenTest ? 'Taken' : 'Not Taken'}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Registered</p>
          <p>{new Date(user.createdAt).toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}
