'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Book {
  id: string
  title: string
  price: number
  salePrice: number | null
  stock: number
  featured: boolean
  createdAt: string
}

export default function BooksManagement() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    price: 0,
    salePrice: 0,
    stock: 0,
    featured: false,
    isbn: '',
  })

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const res = await fetch('/api/admin/books')
      if (res.ok) {
        const data = await res.json()
        setBooks(data)
      }
    } catch (error) {
      console.error('Error fetching books:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/admin/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setFormData({
          title: '',
          subtitle: '',
          description: '',
          price: 0,
          salePrice: 0,
          stock: 0,
          featured: false,
          isbn: '',
        })
        setShowForm(false)
        fetchBooks()
      }
    } catch (error) {
      console.error('Error creating book:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return
    try {
      await fetch(`/api/admin/books/${id}`, { method: 'DELETE' })
      fetchBooks()
    } catch (error) {
      console.error('Error deleting book:', error)
    }
  }

  if (loading) return <div className="p-8">Loading...</div>

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-4xl font-bold text-charcoal">Books</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-gold text-white hover:bg-rose transition-colors font-medium"
        >
          {showForm ? 'Cancel' : 'Add Book'}
        </button>
      </div>

      {/* Add Book Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-border p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 border border-border"
              required
            />
            <input
              type="text"
              placeholder="Subtitle"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              className="px-4 py-2 border border-border"
            />
          </div>
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 border border-border"
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="px-4 py-2 border border-border"
              required
            />
            <input
              type="number"
              placeholder="Sale Price"
              value={formData.salePrice}
              onChange={(e) => setFormData({ ...formData, salePrice: parseFloat(e.target.value) })}
              className="px-4 py-2 border border-border"
            />
            <input
              type="number"
              placeholder="Stock"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
              className="px-4 py-2 border border-border"
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              className="px-4 py-2 border border-border"
            />
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            <span className="text-sm text-charcoal">Featured</span>
          </label>
          <button
            type="submit"
            className="px-6 py-2 bg-gold text-white hover:bg-rose transition-colors font-medium"
          >
            Create Book
          </button>
        </form>
      )}

      {/* Books Table */}
      <div className="bg-white border border-border overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Title</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Price</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Stock</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Featured</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className="border-b border-border hover:bg-cream/50 transition">
                <td className="px-6 py-4 text-sm font-medium text-charcoal">{book.title}</td>
                <td className="px-6 py-4 text-sm text-stone">
                  ${book.salePrice || book.price}
                </td>
                <td className="px-6 py-4 text-sm text-stone">{book.stock}</td>
                <td className="px-6 py-4 text-sm">
                  {book.featured ? <span className="text-gold">✓</span> : <span className="text-stone">—</span>}
                </td>
                <td className="px-6 py-4 text-sm space-x-2">
                  <Link href={`/admin/books/${book.id}`} className="text-gold hover:text-rose">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="text-stone hover:text-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {books.length === 0 && (
        <div className="text-center py-12 text-stone">
          <p>No books found. Create your first book above.</p>
        </div>
      )}
    </div>
  )
}
