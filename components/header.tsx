import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white">
          BitLinks
        </Link>
        <nav className="flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-white/90 transition-colors hover:text-white">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-white/90 transition-colors hover:text-white">
            About
          </Link>
          <Link href="/shorten" className="text-sm font-medium text-white/90 transition-colors hover:text-white">
            Shorten
          </Link>
          <Link href="/contact" className="text-sm font-medium text-white/90 transition-colors hover:text-white">
            Contact Us
          </Link>
          <Button asChild className="bg-purple-500 text-white hover:bg-purple-600">
            <Link href="/shorten">Try Now</Link>
          </Button>
          <Button asChild variant="secondary" className="bg-purple-500 text-white hover:bg-purple-600">
            <Link href="https://github.com" target="_blank">
              GitHub
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
