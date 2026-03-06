'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Order {
  id: string
  orderNumber: string
  firstName: string
  lastName: string
  email: string
  totalAmount: number
  status: string
  paymentStatus: string
  createdAt: string
}

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/admin/orders')
      if (res.ok) {
        const data = await res.json()
        setOrders(data)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="p-8">Loading...</div>

  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold text-charcoal mb-8">Orders</h1>

      <div className="bg-white border border-border overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Order #</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Customer</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Total</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Status</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Payment</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Date</th>
              <th className="px-6 py-4 text-left text-sm font-medium text-charcoal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border hover:bg-cream/50 transition">
                <td className="px-6 py-4 text-sm font-medium text-charcoal">{order.orderNumber}</td>
                <td className="px-6 py-4 text-sm text-stone">
                  {order.firstName} {order.lastName}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-charcoal">
                  ${order.totalAmount.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-sm text-stone">{order.status}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={order.paymentStatus === 'PAID' ? 'text-gold' : 'text-stone'}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-stone">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm">
                  <Link href={`/admin/orders/${order.id}`} className="text-gold hover:text-rose">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12 text-stone">
          <p>No orders yet.</p>
        </div>
      )}
    </div>
  )
}
