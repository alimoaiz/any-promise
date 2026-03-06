import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'

type Book = Awaited<ReturnType<typeof prisma.book.findMany>>[number]

async function ShopBooks() {
  const books = await prisma.book.findMany({
    orderBy: { publishDate: 'desc' },
  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {books.map((book: Book) => (
        <div key={book.id} className="group border border-border p-4">
          <Link href={`/books/${book.slug}`} className="block mb-4">
            <div className="bg-gradient-to-br from-gold/10 to-rose/10 p-4 h-60 flex items-center justify-center overflow-hidden mb-4">
              {book.coverImage ? (
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-border flex items-center justify-center">
                  <span className="text-stone">Cover</span>
                </div>
              )}
            </div>
          </Link>

          <h3 className="font-serif font-bold text-charcoal mb-2 group-hover:text-gold transition-colors line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-stone mb-4 line-clamp-2">{book.description}</p>

          <div className="flex justify-between items-center mb-4">
            <span className="font-serif font-bold text-charcoal">
              ${book.salePrice || book.price}
            </span>
            <span className="text-xs text-stone font-medium">{book.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
          </div>

          <div className="space-y-2">
            <Link
              href={`/books/${book.slug}`}
              className="block w-full px-4 py-2 text-center border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-colors text-sm font-medium"
            >
              View Details
            </Link>
            <button
              disabled={book.stock === 0}
              className="w-full px-4 py-2 bg-gold text-white hover:bg-rose transition-colors disabled:opacity-50 text-sm font-medium"
            >
              {book.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="py-12 md:py-16">
        <div className="container">
          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Shop Books
            </h1>
            <p className="text-lg text-stone">
              Discover and purchase our complete collection of books. Beautifully crafted editions for discerning readers.
            </p>
          </div>

          <ShopBooks />
        </div>
      </main>
      <Footer />
    </>
  )
}
