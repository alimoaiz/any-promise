'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream border-b border-border">
      <nav className="container flex items-center justify-between py-4 md:py-6">
        {/* Logo / Author Name */}
        <Link href="/" className="flex-shrink-0">
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-charcoal hover:text-gold transition-colors">
            The Author
          </h1>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-charcoal hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/books" className="text-stone hover:text-charcoal transition-colors font-medium">
            Books
          </Link>
          <Link href="/about" className="text-stone hover:text-charcoal transition-colors font-medium">
            About
          </Link>
          <Link href="/contact" className="text-stone hover:text-charcoal transition-colors font-medium">
            Contact
          </Link>
          <Link
            href="/shop"
            className="px-4 py-2 bg-gold text-white hover:bg-rose transition-colors font-medium text-sm"
          >
            Shop Books
          </Link>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-cream border-b border-border p-4 md:hidden">
            <div className="flex flex-col gap-4">
              <Link
                href="/books"
                className="text-stone hover:text-charcoal transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Books
              </Link>
              <Link
                href="/about"
                className="text-stone hover:text-charcoal transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-stone hover:text-charcoal transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/shop"
                className="px-4 py-2 bg-gold text-white hover:bg-rose transition-colors font-medium text-sm inline-block"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop Books
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
