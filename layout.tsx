import type { Metadata } from "next"
import "./globals.css"
import Header from "./components/Header"
import Footer from "./components/Footer"

export const metadata: Metadata = {
  title: "The Author | Premium Books & Stories",
  description: "Discover elegant, thoughtfully crafted books by a celebrated author. Explore our latest releases, beautiful editions, and exclusive author insights.",
  openGraph: {
    title: "The Author | Premium Books & Stories",
    description: "Discover elegant, thoughtfully crafted books by a celebrated author.",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#faf8f6" />
      </head>
      <body className="bg-cream text-charcoal font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
