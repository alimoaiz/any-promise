'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Lead {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  country: string | null
  city: string | null
  location: string | null
  source: string
  stage: string
  createdAt: string
}

export default function LeadsManagement() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL')

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/admin/leads')
      if (res.ok) {
        const data = await res.json()
        setLeads(data)
      }
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredLeads = filter !== 'ALL' ? leads.filter((l) => l.stage === filter) : leads

  if (loading) return <div className="p-8">Loading...</div>

  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold text-charcoal mb-8">CRM Leads</h1>

      {/* Filters */}
      <div className="mb-6 flex gap-2 flex-wrap">
        {['ALL', 'NEW', 'CONTACTED', 'QUALIFIED', 'WON', 'LOST'].map((stage) => (
          <button
            key={stage}
            onClick={() => setFilter(stage)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filter === stage
                ? 'bg-gold text-white'
                : 'bg-white border border-border text-charcoal hover:border-gold'
            }`}
          >
            {stage} ({filter === stage ? filteredLeads.length : leads.filter((l) => filter === 'ALL' ? true : l.stage === stage).length})
          </button>
        ))}
      </div>

      {/* Leads Table */}
      <div className="bg-white border border-border overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Name</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Email</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Location</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Source</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Stage</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Date</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="border-b border-border hover:bg-cream/50 transition">
                <td className="px-6 py-4 text-sm font-medium text-charcoal">
                  {lead.firstName} {lead.lastName}
                </td>
                <td className="px-6 py-4 text-sm text-stone">{lead.email}</td>
                <td className="px-6 py-4 text-sm text-stone">
                  {lead.location || `${lead.city}, ${lead.country}`.trim()}
                </td>
                <td className="px-6 py-4 text-sm text-stone">{lead.source.replace('_', ' ')}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 bg-gold/10 text-gold rounded text-xs font-medium">
                    {lead.stage}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-stone">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm">
                  <Link href={`/admin/leads/${lead.id}`} className="text-gold hover:text-rose">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredLeads.length === 0 && (
        <div className="text-center py-12 text-stone">
          <p>No leads found.</p>
        </div>
      )}
    </div>
  )
}
