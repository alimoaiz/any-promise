'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (response.ok) {
        setSubscribed(true)
        setEmail('')
        setTimeout(() => setSubscribed(false), 3000)
      }
    } catch (error) {
      console.error('Newsletter subscribe error:', error)
    }
  }

  return (
    <footer className="bg-charcoal text-cream py-12 md:py-16 mt-16 md:mt-24">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">The Author</h3>
            <p className="text-sm text-gray-400">
              Crafting stories that resonate. Elegant editions for discerning readers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/books" className="text-gold hover:text-rose transition-colors">
                  All Books
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gold hover:text-rose transition-colors">
                  About the Author
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-gold hover:text-rose transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gold hover:text-rose transition-colors">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif font-bold mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-gold hover:text-rose transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gold hover:text-rose transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gold hover:text-rose transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gold hover:text-rose transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Get notified of new releases and exclusive insights.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="px-3 py-2 bg-charcoal border border-gold text-cream placeholder-gray-400 focus:outline-none focus:border-rose"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-gold text-charcoal hover:bg-rose transition-colors font-medium text-sm"
              >
                Subscribe
              </button>
            </form>
            {subscribed && <p className="text-gold text-sm mt-2">✓ Thank you!</p>}
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gold/30 pt-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex gap-6 mb-4 md:mb-0">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-rose transition-colors">
              Twitter
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-rose transition-colors">
              Instagram
            </a>
            <a href="https://goodreads.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-rose transition-colors">
              Goodreads
            </a>
          </div>
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} The Author. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
