"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"

export function DashboardHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/dashboard" className="text-2xl font-bold text-primary font-heading">
            Discenter's
          </Link>
          {/* User Profile */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-semibold">
                U
              </div>
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Usuario</p>
                <p className="text-gray-500 text-xs">Estudiante</p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <Link href="#" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Home
              </Link>
              <Link href="#" className="text-gray-700 hover:text-primary transition-colors font-medium">
                About Us
              </Link>
              <Link href="#" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Courses
              </Link>
              <Link href="#" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Pages
              </Link>
              <Link href="#" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Blog
              </Link>
              <Link href="#" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
