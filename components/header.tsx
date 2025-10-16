"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold">
              Discenter's
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="#caracteristicas" className="text-sm font-medium hover:text-primary transition-colors">
              Características
            </a>
            <a href="#comunidad" className="text-sm font-medium hover:text-primary transition-colors">
              Comunidad
            </a>
            <a href="#blog" className="text-sm font-medium hover:text-primary transition-colors">
              Blog
            </a>
            <a href="#precios" className="text-sm font-medium hover:text-primary transition-colors">
              Precios
            </a>
            <Link href="/login">
              <Button variant="outline" className="ml-4 bg-transparent">
                Iniciar Sesión
              </Button>
            </Link>
            <Link href="/registro">
              <Button>Registrarse →</Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-4">
            <a href="#inicio" className="block text-sm font-medium hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="#caracteristicas" className="block text-sm font-medium hover:text-primary transition-colors">
              Características
            </a>
            <a href="#comunidad" className="block text-sm font-medium hover:text-primary transition-colors">
              Comunidad
            </a>
            <a href="#blog" className="block text-sm font-medium hover:text-primary transition-colors">
              Blog
            </a>
            <a href="#precios" className="block text-sm font-medium hover:text-primary transition-colors">
              Precios
            </a>
            <Link href="/login">
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                Iniciar Sesión
              </Button>
            </Link>
            <Link href="/registro">
              <Button className="w-full mt-2">Registrarse →</Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
