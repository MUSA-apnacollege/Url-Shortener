import { getOriginalUrl } from "@/lib/db-utils"
import { redirect } from "next/navigation"

interface PageProps {
  params: Promise<{
    shortCode: string
  }>
}

export default async function RedirectPage({ params }: PageProps) {
  const { shortCode } = await params
  const originalUrl = await getOriginalUrl(shortCode)

  if (originalUrl) {
    redirect(originalUrl)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-purple-50 to-purple-100">
      <div className="rounded-lg bg-white p-8 text-center shadow-lg">
        <h1 className="mb-4 text-2xl font-bold text-gray-900">URL Not Found</h1>
        <p className="text-gray-600">The short URL you're looking for doesn't exist or has been removed.</p>
      </div>
    </div>
  )
}
