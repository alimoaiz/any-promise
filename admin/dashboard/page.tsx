'use client'

import { useEffect, useState } from 'react'

interface DashboardStats {
  totalLeads: number
  totalOrders: number
  totalRevenue: number
  pendingPayments: number
  recentLeads: any[]
  recentOrders: any[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch data from APIs
        const [leadsRes, ordersRes] = await Promise.all([
          fetch('/api/admin/leads'),
          fetch('/api/admin/orders'),
        ])

        const leads = leadsRes.ok ? await leadsRes.json() : []
        const orders = ordersRes.ok ? await ordersRes.json() : []

        const totalRevenue = orders.reduce((sum: number, order: any) => sum + order.totalAmount, 0)
        const pendingPayments = orders.filter((o: any) => o.paymentStatus === 'PENDING').length

        setStats({
          totalLeads: leads.length,
          totalOrders: orders.length,
          totalRevenue,
          pendingPayments,
          recentLeads: leads.slice(0, 5),
          recentOrders: orders.slice(0, 5),
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) return <div className="p-8">Loading...</div>
  if (!stats) return <div className="p-8">Error loading dashboard</div>

  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold text-charcoal mb-12">Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white border border-border p-6">
          <p className="text-sm text-stone mb-2">Total Leads</p>
          <p className="font-serif text-3xl font-bold text-charcoal">{stats.totalLeads}</p>
        </div>
        <div className="bg-white border border-border p-6">
          <p className="text-sm text-stone mb-2">Total Orders</p>
          <p className="font-serif text-3xl font-bold text-charcoal">{stats.totalOrders}</p>
        </div>
        <div className="bg-white border border-border p-6">
          <p className="text-sm text-stone mb-2">Total Revenue</p>
          <p className="font-serif text-3xl font-bold text-charcoal">${stats.totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-white border border-border p-6">
          <p className="text-sm text-stone mb-2">Pending Payments</p>
          <p className="font-serif text-3xl font-bold text-gold">{stats.pendingPayments}</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Recent Orders */}
        <div className="bg-white border border-border p-6">
          <h2 className="font-serif text-xl font-bold text-charcoal mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {stats.recentOrders.map((order: any) => (
              <div key={order.id} className="pb-4 border-b border-border last:border-b-0">
                <p className="font-medium text-charcoal">{order.firstName} {order.lastName}</p>
                <p className="text-sm text-stone">{order.orderNumber}</p>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-stone">${order.totalAmount.toFixed(2)}</span>
                  <span className={`font-medium ${order.paymentStatus === 'PAID' ? 'text-gold' : 'text-stone'}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white border border-border p-6">
          <h2 className="font-serif text-xl font-bold text-charcoal mb-6">Recent Leads</h2>
          <div className="space-y-4">
            {stats.recentLeads.map((lead: any) => (
              <div key={lead.id} className="pb-4 border-b border-border last:border-b-0">
                <p className="font-medium text-charcoal">{lead.firstName} {lead.lastName}</p>
                <p className="text-sm text-stone">{lead.email}</p>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-stone">{lead.source}</span>
                  <span className="text-stone">{lead.stage}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
