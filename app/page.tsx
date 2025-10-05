import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <h1 className="text-balance text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">
              The best URL shortener in the Market
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-gray-700">
              We are the most straightforward URL Shortener in the world. Most of the url shorteners will track you or
              ask you to give your details for login. We understand your needs and hence we have created this URL
              shortener
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg" className="bg-purple-600 text-white hover:bg-purple-700">
                <Link href="/shorten">Try Now</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="bg-purple-500 text-white hover:bg-purple-600">
                <Link href="https://github.com" target="_blank">
                  GitHub
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/team-collaboration-illustration-with-people-workin.jpg"
              alt="Team collaboration illustration"
              className="h-auto w-full max-w-lg"
            />
          </div>
        </div>
      </main>
    </div>
  )
}
