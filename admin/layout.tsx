'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useState } from 'react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Don't show sidebar on login page
  if (pathname === '/admin/login') {
    return children
  }

  const handleLogout = async () => {
    await fetch('/api/admin/auth/login', { method: 'DELETE' })
    router.push('/admin/login')
  }

  return (
    <div className="flex h-screen bg-cream">
      {/* Sidebar */}
      <aside className={`${
        sidebarOpen ? 'block' : 'hidden'
      } md:block w-64 bg-charcoal text-cream border-r border-gold/20`}>
        <div className="p-6 border-b border-gold/20">
          <Link href="/admin/dashboard" className="font-serif text-xl font-bold hover:text-gold transition-colors">
            Admin Panel
          </Link>
        </div>

        <nav className="p-6 space-y-2">
          <Link
            href="/admin/dashboard"
            className="block px-4 py-2 text-cream hover:bg-gold/20 transition-colors rounded"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/books"
            className="block px-4 py-2 text-cream hover:bg-gold/20 transition-colors rounded"
          >
            Books
          </Link>
          <Link
            href="/admin/orders"
            className="block px-4 py-2 text-cream hover:bg-gold/20 transition-colors rounded"
          >
            Orders
          </Link>
          <Link
            href="/admin/leads"
            className="block px-4 py-2 text-cream hover:bg-gold/20 transition-colors rounded"
          >
            Leads (CRM)
          </Link>
          <Link
            href="/admin/categories"
            className="block px-4 py-2 text-cream hover:bg-gold/20 transition-colors rounded"
          >
            Categories
          </Link>
          <Link
            href="/admin/settings"
            className="block px-4 py-2 text-cream hover:bg-gold/20 transition-colors rounded"
          >
            Settings
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-rose text-white hover:bg-gold transition-colors text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 text-charcoal hover:text-gold transition-colors"
          >
            ☰
          </button>
          <h2 className="font-serif text-lg font-bold text-charcoal"></h2>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-stone hover:text-charcoal text-sm">
              ← Back to Site
            </Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
