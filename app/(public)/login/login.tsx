'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Login } from '@/api/api'

export default function AdminLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
     
      if (password == '' || email == "") {
        alert("Fill all the field")
        return
      }

      Login({ email: email, password: password}).then((res) => {
        localStorage.setItem('adminToken', res.data.Token)
        alert(res.data.message)
        router.push('/user')

      }).catch((e) => {
        alert("unable to Login")
        console.log("error", e)
        return
      })
    } catch (err) {
      console.error(err)
      alert('Failed to send OTP')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        // onSubmit={(e: any) => { e.preventDefault()}}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Admin Login
        </h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-2 rounded text-sm">
            {error}
          </p>
        )}

        <div>
          <label className="text-sm font-semibold text-gray-600">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="admin@example.com"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-600">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            placeholder="********"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}
