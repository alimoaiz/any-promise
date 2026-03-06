import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const books = await prisma.book.findMany({
      orderBy: { publishDate: 'desc' },
    })
    return NextResponse.json(books)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch books' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      subtitle,
      description,
      price,
      salePrice,
      stock,
      featured,
      isbn,
      publishDate,
      formats = ['Paperback', 'eBook'],
    } = body

    if (!title || !description || !price) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const slug = slugify(title)

    const book = await prisma.book.create({
      data: {
        title,
        subtitle,
        slug,
        description,
        price,
        salePrice,
        stock,
        featured,
        isbn,
        publishDate: publishDate ? new Date(publishDate) : null,
        formats,
      },
    })

    return NextResponse.json(book, { status: 201 })
  } catch (error) {
    console.error('Error creating book:', error)
    return NextResponse.json(
      { error: 'Failed to create book' },
      { status: 500 }
    )
  }
}
