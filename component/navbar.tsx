'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const links = [
    { name: 'Question', href: '/question/detail' },
    { name: 'Users', href: '/user' },
    { name: 'Get Results', href: '/admin/results' },
    { name: 'Not Taken Test', href: '/admin/not-taken' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setOpen(false)
    router.push('/login')
  }

  return (
    <nav className="bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/admin" className="text-xl font-bold text-indigo-600">
          Admin Panel
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-700 font-medium hover:text-indigo-600 transition"
            >
              {link.name}
            </Link>
          ))}

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 text-gray-700 font-medium hover:bg-indigo-50"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Logout */}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 bg-red-600 text-white font-semibold hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}


