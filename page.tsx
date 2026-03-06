import Header from './components/Header'
import Footer from './components/Footer'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'

type Book = Awaited<ReturnType<typeof prisma.book.findMany>>[number]

export default async function Home() {
  // Fetch featured book
  const featuredBook = await prisma.book.findFirst({
    where: { featured: true },
  })

  // Fetch latest books
  const latestBooks = await prisma.book.findMany({
    orderBy: { publishDate: 'desc' },
    take: 4,
  })

  return (
    <>
      <Header />
      
      <main>
        {/* Professional Author Hero Section */}
        <section className="bg-cream py-20 md:py-32 relative">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left: Author Information */}
              <div>
                <h1 className="font-serif text-6xl md:text-7xl font-bold text-charcoal mb-3 leading-tight">
                  The Author
                </h1>
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-1 w-12 bg-gradient-to-r from-gold to-rose"></div>
                  <p className="text-gold font-bold uppercase tracking-widest text-sm">
                    Literary Fiction Writer
                  </p>
                </div>
                
                <p className="text-lg text-charcoal leading-relaxed mb-6">
                  I'm a passionate writer based in contemporary settings, focusing on human connection, personal growth, and the beauty of relationships. My stories explore love, loss, and transformation through carefully crafted narratives.
                </p>
                <p className="text-stone text-base leading-relaxed mb-10">
                  Each book blends emotional depth with beautiful prose, creating worlds where readers discover new perspectives on life and meaning. Join thousands of readers who have been moved by these stories of hope, resilience, and discovery.
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="px-8 py-3 bg-gold text-white hover:bg-rose transition-all duration-300 font-semibold uppercase tracking-wide text-center"
                  >
                    Contact Me
                  </Link>
                  <Link
                    href="/shop"
                    className="px-8 py-3 border-2 border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 font-semibold uppercase tracking-wide text-center"
                  >
                    Books on Store
                  </Link>
                </div>
              </div>

              {/* Right: Professional Photo Frame */}
              <div className="flex items-center justify-center relative">
                {/* Decorative circles background */}
                <div className="absolute top-10 right-10 w-20 h-20 border-3 border-gold/40 rounded-full"></div>
                <div className="absolute bottom-20 left-10 w-32 h-32 border-3 border-gold/20 rounded-full"></div>
                
                {/* Main oval frame */}
                <div className="relative w-full max-w-sm">
                  {/* Decorative shapes */}
                  <div className="absolute -top-8 -right-8 w-28 h-28 bg-gold rounded-full opacity-60"></div>
                  <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-rose rounded-full opacity-40"></div>
                  
                  {/* Oval image container */}
                  <div className="relative z-10 overflow-hidden">
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 400" preserveAspectRatio="none">
                      <ellipse cx="150" cy="180" rx="140" ry="180" fill="none" stroke="#c9a961" strokeWidth="4"/>
                    </svg>
                    <div className="relative p-6 pt-10">
                      <div className="bg-gradient-to-b from-gold/20 to-rose/20 rounded-full aspect-square flex items-center justify-center border-2 border-gold/30 overflow-hidden backdrop-blur-sm">
                        <div className="w-full h-full bg-stone/10 flex flex-col items-center justify-center">
                          <p className="text-6xl mb-4">✨</p>
                          <p className="text-charcoal font-serif text-xl">Your Photo</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Book Highlight */}
        {featuredBook && (
          <section className="py-16 md:py-24 bg-white animate-slideUp">
            <div className="container">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-12 text-center">
                Featured Work
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="bg-gradient-to-br from-gold/10 to-rose/10 p-8 flex items-center justify-center min-h-96">
                  {featuredBook.coverImage ? (
                    <img
                      src={featuredBook.coverImage}
                      alt={featuredBook.title}
                      className="w-full h-auto shadow-subtle"
                    />
                  ) : (
                    <div className="w-full h-96 bg-border flex items-center justify-center">
                      <span className="text-stone">Book Cover</span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mb-4">
                    {featuredBook.title}
                  </h3>
                  {featuredBook.subtitle && (
                    <p className="text-lg text-stone mb-4 italic">{featuredBook.subtitle}</p>
                  )}
                  <p className="text-stone text-lg mb-6 leading-relaxed">
                    {featuredBook.description}
                  </p>
                  <div className="flex items-baseline gap-4 mb-8">
                    <span className="font-serif text-3xl font-bold text-charcoal">
                      ${featuredBook.salePrice || featuredBook.price}
                    </span>
                    {featuredBook.salePrice && (
                      <span className="line-through text-stone">${featuredBook.price}</span>
                    )}
                  </div>
                  <Link
                    href={`/books/${featuredBook.slug}`}
                    className="px-6 py-3 bg-gold text-white hover:bg-rose transition-colors font-medium inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Latest Releases */}
        {latestBooks.length > 0 && (
          <section className="py-16 md:py-24 bg-cream">
            <div className="container">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-12 text-center">
                Latest Releases
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {latestBooks.map((book: Book) => (
                  <Link
                    key={book.id}
                    href={`/books/${book.slug}`}
                    className="group"
                  >
                    <div className="bg-gradient-to-br from-gold/10 to-rose/10 p-4 h-60 flex items-center justify-center mb-4 overflow-hidden">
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
                    <h4 className="font-serif font-bold text-charcoal mb-2 group-hover:text-gold transition-colors">
                      {book.title}
                    </h4>
                    <p className="text-sm text-stone mb-3 line-clamp-2">{book.description}</p>
                    <p className="font-serif font-bold text-charcoal">
                      ${book.salePrice || book.price}
                    </p>
                  </Link>
                ))}
              </div>
              <div className="text-center mt-12">
                <Link
                  href="/books"
                  className="px-6 py-3 bg-charcoal text-cream hover:bg-gold hover:text-charcoal transition-colors font-medium"
                >
                  Browse All Books
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Testimonials Section */}
        <section className="py-16 md:py-24 bg-charcoal text-cream">
          <div className="container">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-center">
              What Readers Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "A profound meditation on the human condition. I was captivated from the first page.",
                  author: "Sarah Mitchell",
                  title: "Book Reviewer",
                },
                {
                  quote: "Exquisitely written with stunning imagery. A masterpiece of contemporary literature.",
                  author: "James Chen",
                  title: "Literary Critic",
                },
                {
                  quote: "This book stayed with me long after I finished reading. Absolutely transformative.",
                  author: "Elena Rodriguez",
                  title: "Reader",
                },
              ].map((testimonial, i) => (
                <div key={i} className="border-l-4 border-gold pl-6">
                  <p className="text-lg mb-4 italic">"{testimonial.quote}"</p>
                  <p className="font-serif font-bold">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">{testimonial.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Author Intro */}
        <section className="py-16 md:py-24 bg-cream">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-gold/10 to-rose/10 p-8 h-96 flex items-center justify-center">
                <div className="w-full h-full bg-border flex items-center justify-center">
                  <span className="text-stone text-lg">Author Portrait</span>
                </div>
              </div>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
                  About the Author
                </h2>
                <p className="text-stone mb-4 leading-relaxed">
                  I'm a writer deeply invested in exploring the nuances of human connection, identity, and belonging. My work draws from years of observing how people navigate the complexities of modern life.
                </p>
                <p className="text-stone mb-6 leading-relaxed">
                  Each book I create is crafted with meticulous attention to language, pacing, and emotional resonance. I believe literature should be a sanctuary—a space for reflection and discovery.
                </p>
                <Link
                  href="/about"
                  className="px-6 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-colors font-medium inline-block"
                >
                  Read Full Bio
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
