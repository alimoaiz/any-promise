'use client'

import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: [], // TODO: Get items from cart
          totalAmount: 0, // TODO: Calculate from cart
        }),
      })

      if (response.ok) {
        const data = await response.json()
        router.push(`/order-confirmation/${data.orderId}`)
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to create order')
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
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-12">
            Checkout
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Form */}
            <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700">
                  {error}
                </div>
              )}

              <div>
                <h2 className="font-serif text-xl font-bold text-charcoal mb-4">Shipping Information</h2>
                <div className="space-y-4">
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
                    placeholder="Phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                  />

                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      className="px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State/Province"
                      value={formData.state}
                      onChange={handleChange}
                      className="px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="Postal Code"
                      required
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                    />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>

                  <textarea
                    name="notes"
                    placeholder="Order notes (optional)"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border bg-white text-charcoal focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gold text-white hover:bg-rose transition-colors font-medium disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Complete Order'}
              </button>
            </form>

            {/* Order Summary */}
            <div className="border border-border p-6 h-fit bg-cream">
              <h2 className="font-serif text-xl font-bold text-charcoal mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                {/* TODO: Show cart items */}
                <p className="text-stone">No items in cart yet</p>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>Calculated</span>
                </div>
              </div>
              <div className="font-serif font-bold text-lg text-charcoal">
                Total: $0.00
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
