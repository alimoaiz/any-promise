import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Suspense } from 'react'

type Book = Awaited<ReturnType<typeof prisma.book.findMany>>[number]

async function BooksList({ searchParams }: { searchParams: { category?: string; sort?: string } }) {
  const books = await prisma.book.findMany({
    orderBy: searchParams.sort === 'price-low' ? { price: 'asc' } : { publishDate: 'desc' },
  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {books.map((book: Book) => (
        <Link key={book.id} href={`/books/${book.slug}`} className="group">
          <div className="bg-gradient-to-br from-gold/10 to-rose/10 p-4 h-80 flex items-center justify-center mb-4 overflow-hidden">
            {book.coverImage ? (
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full bg-border flex items-center justify-center">
                <span className="text-stone">Book Cover</span>
              </div>
            )}
          </div>
          <h3 className="font-serif font-bold text-charcoal mb-2 group-hover:text-gold transition-colors line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-stone mb-3 line-clamp-2">{book.description}</p>
          <div className="flex justify-between items-baseline">
            <span className="font-serif font-bold text-charcoal">
              ${book.salePrice || book.price}
            </span>
            <span className="text-xs text-stone">{book.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default function BooksPage() {
  return (
    <>
      <Header />
      <main className="py-12 md:py-16">
        <div className="container">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Books
          </h1>
          <p className="text-lg text-stone mb-12">
            Explore our carefully curated collection of literary works.
          </p>

          <Suspense fallback={<div>Loading books...</div>}>
            <BooksList searchParams={{}} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  )
}
