import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="py-12 md:py-16">
        <div className="container max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-8">
            About the Author
          </h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">Journey</h2>
              <p className="text-lg text-stone leading-relaxed mb-6">
                I began my writing career with a simple belief: stories matter. They have the power to transform how we see ourselves and the world around us. Each book I write is an exploration of what it means to be human—the joys, the struggles, the moments of grace that define our lives.
              </p>
              <p className="text-lg text-stone leading-relaxed">
                Over the years, my work has been shaped by conversations with readers, travels to unfamiliar places, and the quiet reflection that comes with the writing process. I approach each project with deliberate care, ensuring that every word serves a purpose.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">Philosophy</h2>
              <p className="text-lg text-stone leading-relaxed mb-6">
                Literature, in my view, should be a refuge—a place where readers can encounter ideas, emotions, and perspectives that enrich their understanding. I write for those who hunger for meaning, for those who believe that stories are a form of truth-telling.
              </p>
              <p className="text-lg text-stone leading-relaxed">
                My aim is not to provide easy answers, but to ask better questions. To create spaces within my narratives where readers can project their own experiences and find resonance.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">Achievements</h2>
              <ul className="space-y-4">
                {[
                  'National Book Award Nominee (2022)',
                  'Featured in The New York Times Book Review',
                  'International Literature Prize Winner (2021)',
                  'Bestselling Author across 15 countries',
                  'Featured Speaker at Major Literary Festivals',
                ].map((achievement, i) => (
                  <li key={i} className="flex gap-4 text-stone">
                    <span className="text-gold">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">Connect</h2>
              <p className="text-lg text-stone leading-relaxed mb-6">
                I'm always interested in hearing from readers. Whether you have a question, a thought about one of my books, or simply want to share how a story moved you, I'd love to hear from you.
              </p>
              <div className="flex gap-4">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-rose">
                  Twitter
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-rose">
                  Instagram
                </a>
                <a href="mailto:hello@example.com" className="text-gold hover:text-rose">
                  Email
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
