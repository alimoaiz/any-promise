'use client'

import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ContactPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'CONTACT_FORM',
        }),
      })

      if (response.ok) {
        setSuccess(true)
        setFormData({ firstName: '', lastName: '', email: '', phone: '', country: '', message: '' })
        setTimeout(() => {
          setSuccess(false)
        }, 5000)
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to send message')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="py-12 md:py-16">
        <div className="container max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-stone mb-12">
            Have a question or want to share your thoughts? I'd love to hear from you. Fill out the form below and I'll get back to you as soon as possible.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {success && (
                <div className="p-4 bg-gold/20 border border-gold text-gold text-sm">
                  Thank you! Your message has been received. I'll get back to you soon.
                </div>
              )}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone (optional)"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
              />

              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
              >
                <option value="">Select Country (optional)</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Other">Other</option>
              </select>

              <textarea
                name="message"
                placeholder="Your message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gold text-white hover:bg-rose transition-colors font-medium disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">Email</h3>
                <a href="mailto:hello@example.com" className="text-gold hover:text-rose">
                  hello@example.com
                </a>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">Social Media</h3>
                <div className="space-y-2">
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="block text-gold hover:text-rose">
                    Twitter
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block text-gold hover:text-rose">
                    Instagram
                  </a>
                  <a href="https://goodreads.com" target="_blank" rel="noopener noreferrer" className="block text-gold hover:text-rose">
                    Goodreads
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-3">Response Time</h3>
                <p className="text-stone">
                  I aim to respond to all inquiries within 2-3 business days. Thank you for your patience!
                </p>
              </div>

              {/* Map Placeholder */}
              <div className="bg-border p-8 flex items-center justify-center min-h-64">
                <span className="text-stone">Map Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
