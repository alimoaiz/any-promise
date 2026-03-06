'use client'

import { useState } from 'react'

interface Category {
  id: string
  name: string
  slug: string
}

export default function CategoriesManagement() {
  const [categories] = useState<Category[]>([
    { id: '1', name: 'Fiction', slug: 'fiction' },
    { id: '2', name: 'Literary', slug: 'literary' },
    { id: '3', name: 'Contemporary', slug: 'contemporary' },
    { id: '4', name: 'Philosophy', slug: 'philosophy' },
  ])

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-4xl font-bold text-charcoal">Categories</h1>
        <button className="px-4 py-2 bg-gold text-white hover:bg-rose transition-colors font-medium">
          Add Category
        </button>
      </div>

      <div className="bg-white border border-border overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Name</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Slug</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-border hover:bg-cream/50 transition">
                <td className="px-6 py-4 text-sm font-medium text-charcoal">{cat.name}</td>
                <td className="px-6 py-4 text-sm text-stone">{cat.slug}</td>
                <td className="px-6 py-4 text-sm space-x-2">
                  <button className="text-gold hover:text-rose">Edit</button>
                  <button className="text-stone hover:text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
