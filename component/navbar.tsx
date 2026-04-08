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
    { name: 'Guest', href: '/debteduser' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setOpen(false)
    router.push('/login')
  }

  return (
    <nav className="bg-[#001740] shadow-lg border-b border-[#2417d3]/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/admin"
          className="text-2xl font-bold text-[#fbc816] tracking-wide"
        >
          Admin Panel
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white font-medium hover:text-[#ffdb60] transition duration-300"
            >
              {link.name}
            </Link>
          ))}

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="bg-[#2417d3] text-white px-5 py-2 rounded-xl font-semibold 
            hover:bg-[#1c12b5] transition-all duration-300 
            hover:shadow-lg hover:shadow-[#2417d3]/40"
          >
            Logout
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-[#fbc816]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#001740] border-t border-[#2417d3]/30">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-white font-medium 
              hover:bg-[#2417d3]/20 transition"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Logout */}
          <button
            onClick={handleLogout}
            className="w-full text-left px-6 py-4 bg-[#2417d3] text-white 
            font-semibold hover:bg-[#1c12b5] transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}
