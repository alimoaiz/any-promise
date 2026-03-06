'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.token) {
          window.localStorage.setItem('admin_token', data.token)
        }
        router.push('/admin/dashboard')
      } else {
        const data = await response.json()
        setError(data.error || 'Login failed. Please try again.')
      }
    } catch (err) {
      setError('Connection error. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-charcoal via-charcoal to-black flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose/20 rounded-full blur-3xl animate-pulse" style={{animationDuration: '5s'}}></div>
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6s'}}></div>

      {/* Main Content */}
      <div className="w-full max-w-md relative z-10">
        {/* Animated Logo Section */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-8 group">
            <div className="relative w-24 h-24 mx-auto">
              {/* Animated Rings */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold to-rose rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-spin" style={{animationDuration: '3s'}}></div>
              <div className="absolute inset-2 bg-gradient-to-r from-rose to-gold rounded-2xl animate-spin" style={{animationDuration: '4s', animationDirection: 'reverse'}}></div>
              
              {/* Logo Content */}
              <div className="absolute inset-3 bg-gradient-to-br from-charcoal to-charcoal/80 rounded-xl flex items-center justify-center backdrop-blur-sm border border-gold/30">
                <span className="font-serif text-4xl font-bold bg-gradient-to-r from-gold to-rose bg-clip-text text-transparent">A</span>
              </div>
            </div>
          </Link>

          <h1 className="font-serif text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-gold via-rose to-gold bg-clip-text mb-3">
            The Author
          </h1>
          <p className="text-lg text-gold font-semibold mb-1">Admin Portal</p>
          <p className="text-sm text-stone/80">Access your literary empire</p>
        </div>

        {/* Login Card with Glassmorphism */}
        <div className="relative group mb-6">
          {/* Glowing Border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-gold via-rose to-gold rounded-2xl opacity-50 group-hover:opacity-100 transition duration-300 blur-lg"></div>
          
          {/* Card Content */}
          <div className="relative bg-charcoal/40 backdrop-blur-xl border border-gold/20 rounded-2xl p-8 hover:border-gold/40 transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Alert */}
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg backdrop-blur-sm animate-shake">
                  <p className="text-red-400 text-sm font-semibold">⚠️ Error</p>
                  <p className="text-red-300/90 text-sm mt-1">{error}</p>
                </div>
              )}

              {/* Email Field */}
              <div className="group/field">
                <label className="block text-sm font-bold text-gold mb-3 uppercase tracking-wider">
                  📧 Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full px-5 py-3 bg-white/5 border border-gold/30 rounded-lg text-white placeholder:text-stone/50 focus:outline-none focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30 transition-all duration-300 group-hover/field:border-gold/50"
                    required
                  />
                  <div className="absolute right-3 top-3.5 text-gold opacity-50">✓</div>
                </div>
              </div>

              {/* Password Field */}
              <div className="group/field">
                <label className="block text-sm font-bold text-gold mb-3 uppercase tracking-wider">
                  🔐 Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-5 py-3 bg-white/5 border border-gold/30 rounded-lg text-white placeholder:text-stone/50 focus:outline-none focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30 transition-all duration-300 group-hover/field:border-gold/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-gold/70 hover:text-gold transition-colors"
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 mt-8 group/btn relative overflow-hidden rounded-lg font-bold text-charcoal uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-gold to-rose group-hover/btn:from-rose group-hover/btn:to-gold transition-all duration-500"></div>
                
                {/* Animated Border */}
                <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>

                {/* Button Text */}
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <span className="inline-block animate-spin">⚡</span>
                      Signing In...
                    </>
                  ) : (
                    <>
                      Enter Admin Panel
                      <span className="text-lg">→</span>
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Demo Credentials Card */}
        <div className="relative group mb-6">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-gold/50 to-rose/50 rounded-xl opacity-30 group-hover:opacity-50 transition duration-300 blur"></div>
          <div className="relative bg-gradient-to-br from-gold/10 to-rose/10 backdrop-blur-md border border-gold/30 rounded-xl p-6 hover:border-gold/50 transition-all duration-300">
            <p className="text-xs font-bold text-gold uppercase tracking-widest mb-4">🎫 Demo Access</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-gold font-bold min-w-fit">Email:</span>
                <code className="flex-1 text-white/80 font-mono text-sm bg-black/20 px-3 py-1 rounded border border-gold/20">
                  admin@example.com
                </code>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold font-bold min-w-fit">Pass:</span>
                <code className="flex-1 text-white/80 font-mono text-sm bg-black/20 px-3 py-1 rounded border border-gold/20">
                  admin123
                </code>
              </div>
            </div>
            <p className="text-xs text-white/50 mt-4 pt-4 border-t border-gold/20">
              💡 Click on fields to copy credentials
            </p>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm text-stone/70 hover:text-gold transition-colors duration-300 group/link"
          >
            <span className="group-hover/link:-translate-x-1 transition-transform duration-300">←</span>
            <span>Back to Main Site</span>
          </Link>
        </div>

        {/* Decorative Bottom Element */}
        <div className="mt-12 h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent rounded-full"></div>
      </div>
    </div>
  )
}
