'use client'

import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Book {
  id: string
  title: string
  subtitle: string | null
  description: string
  coverImage: string | null
  price: number
  salePrice: number | null
  stock: number
  formats: string[]
  publishDate: string | null
  isbn: string | null
  slug: string
}

export default function BookDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(`/api/books/${slug}`)
        if (response.ok) {
          const data = await response.json()
          setBook(data)
        }
      } catch (error) {
        console.error('Error fetching book:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchBook()
  }, [slug])

  const handleAddToCart = () => {
    // TODO: Implement cart functionality
    console.log(`Adding ${quantity} copies of ${book?.title} to cart`)
  }

  if (loading) return <div>Loading...</div>
  if (!book) return <div>Book not found</div>

  return (
    <>
      <Header />
      <main className="py-12 md:py-16">
        <div className="container">
          <Link href="/books" className="text-gold hover:text-rose mb-6 inline-block">
            ← Back to Books
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Book Cover */}
            <div className="bg-gradient-to-br from-gold/10 to-rose/10 p-8 flex items-center justify-center h-full min-h-96">
              {book.coverImage ? (
                <img src={book.coverImage} alt={book.title} className="w-full h-auto shadow-subtle" />
              ) : (
                <div className="w-full h-96 bg-border flex items-center justify-center">
                  <span className="text-stone">Book Cover</span>
                </div>
              )}
            </div>

            {/* Book Details */}
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
                {book.title}
              </h1>
              {book.subtitle && (
                <p className="text-xl text-stone italic mb-6">{book.subtitle}</p>
              )}

              {/* Pricing */}
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-serif text-3xl font-bold text-charcoal">
                  ${book.salePrice || book.price}
                </span>
                {book.salePrice && (
                  <span className="line-through text-stone">${book.price}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-lg text-stone leading-relaxed mb-8">{book.description}</p>

              {/* Book Info */}
              <div className="space-y-3 mb-8 pb-8 border-b border-border">
                {book.formats && book.formats.length > 0 && (
                  <div>
                    <p className="text-sm text-stone">
                      <span className="font-medium">Available Formats:</span> {book.formats.join(', ')}
                    </p>
                  </div>
                )}
                {book.isbn && (
                  <p className="text-sm text-stone">
                    <span className="font-medium">ISBN:</span> {book.isbn}
                  </p>
                )}
                {book.publishDate && (
                  <p className="text-sm text-stone">
                    <span className="font-medium">Published:</span>{' '}
                    {new Date(book.publishDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              {/* Purchase Options */}
              {book.stock > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <label className="text-sm font-medium">Quantity:</label>
                    <input
                      type="number"
                      min="1"
                      max={book.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="w-16 px-3 py-2 border border-border"
                    />
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="w-full px-6 py-3 bg-gold text-white hover:bg-rose transition-colors font-medium"
                  >
                    Add to Cart
                  </button>
                  <button className="w-full px-6 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-colors font-medium">
                    Buy Now
                  </button>
                </div>
              ) : (
                <button disabled className="w-full px-6 py-3 bg-stone text-white cursor-not-allowed opacity-50">
                  Out of Stock
                </button>
              )}
            </div>
          </div>

          {/* Reviews Section */}
          <div className="border-t border-border pt-12">
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-8">Reader Reviews</h2>
            <div className="space-y-6">
              {[
                { author: 'Beautiful prose', rating: 5, text: 'Captivating from start to finish.' },
                { author: 'Deeply moving', rating: 5, text: 'A must-read for anyone who loves literature.' },
              ].map((review, i) => (
                <div key={i} className="border-b border-border pb-6 last:border-b-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-serif font-bold">{review.author}</span>
                    <span className="text-gold">★★★★★</span>
                  </div>
                  <p className="text-stone">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
