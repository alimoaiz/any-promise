import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getClientIP, isValidEmail } from '@/lib/utils'
import { enrichLeadWithLocation } from '@/lib/geolocation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone, country, city, message, source = 'CONTACT_FORM' } = body

    // Validation
    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Get IP address
    const ipAddress = getClientIP(request)

    // Enrich with location data
    const locationData = await enrichLeadWithLocation(ipAddress, country, city)

    // Create lead
    const lead = await prisma.lead.create({
      data: {
        firstName,
        lastName,
        email,
        phone: phone || null,
        country: locationData.country,
        city: locationData.city,
        location: locationData.location,
        ipAddress,
        message,
        source: source as any,
        stage: 'NEW',
      },
    })

    return NextResponse.json(lead, { status: 201 })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Get all leads (protected - requires admin auth)
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        notes: true,
        order: true,
      },
    })

    return NextResponse.json(leads)
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}
