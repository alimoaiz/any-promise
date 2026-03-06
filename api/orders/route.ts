import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateOrderNumber, getClientIP } from '@/lib/utils'
import { enrichLeadWithLocation } from '@/lib/geolocation'
import { paymentService } from '@/lib/payment'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      postalCode,
      country,
      notes,
      items = [],
      totalAmount,
    } = body

    // Validation
    if (!firstName || !lastName || !email || !address) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get IP address
    const ipAddress = getClientIP(request)

    // Enrich with location
    const locationData = await enrichLeadWithLocation(ipAddress, country, city)

    // Generate order number
    const orderNumber = generateOrderNumber()

    // Create payment intent
    const paymentIntent = await paymentService.createPaymentIntent(totalAmount, 'USD', {
      orderNumber,
      email,
    })

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber,
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        state,
        postalCode,
        country,
        notes,
        ipAddress,
        location: locationData.location,
        totalAmount,
        paymentStatus: 'PENDING',
        transactionId: paymentIntent.id,
        items: {
          create: items.map((item: any) => ({
            bookId: item.bookId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: true,
      },
    })

    // Create associated lead
    const lead = await prisma.lead.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        country: locationData.country,
        city: locationData.city,
        location: locationData.location,
        ipAddress,
        source: 'ORDER',
        orderId: order.id,
        stage: 'NEW',
      },
    })

    return NextResponse.json(
      {
        orderId: order.id,
        orderNumber: order.orderNumber,
        paymentIntentId: paymentIntent.id,
        leadId: lead.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        items: {
          include: {
            book: true,
          },
        },
      },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
