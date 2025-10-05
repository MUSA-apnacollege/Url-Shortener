"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function ShortenPage() {
  const [originalUrl, setOriginalUrl] = useState("")
  const [customShortCode, setCustomShortCode] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleGenerate = async () => {
    if (!originalUrl) {
      toast({
        title: "Error",
        description: "Please enter a URL",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalUrl,
          customShortCode: customShortCode || undefined,
        }),
      })

      const data = await response.json()

      if (data.success) {
        const generatedUrl = `${window.location.origin}/${data.shortCode}`
        setShortUrl(generatedUrl)
        toast({
          title: "URL Generated Successfully",
          description: "Your short URL is ready!",
        })
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to generate URL",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("[v0] Error generating URL:", error)
      toast({
        title: "Error",
        description: "Failed to generate URL",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100">
      <Header />
      <main className="mx-auto max-w-2xl px-6 py-16">
        <div className="rounded-lg bg-white/80 p-8 shadow-lg backdrop-blur-sm">
          <h1 className="mb-8 text-center text-3xl font-bold text-gray-900">Generate your short URLs</h1>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="original-url" className="text-gray-700">
                Enter your URL
              </Label>
              <Input
                id="original-url"
                type="url"
                placeholder="Enter your URL"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                className="border-gray-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="custom-code" className="text-gray-700">
                Enter your preferred short URL text
              </Label>
              <Input
                id="custom-code"
                type="text"
                placeholder="Enter your preferred short URL text"
                value={customShortCode}
                onChange={(e) => setCustomShortCode(e.target.value)}
                className="border-gray-300"
              />
            </div>
            <Button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-purple-600 py-6 text-lg font-semibold text-white hover:bg-purple-700"
            >
              {isLoading ? "Generating..." : "Generate"}
            </Button>
            {shortUrl && (
              <div className="space-y-2 pt-4">
                <Label className="text-gray-900">Your Link</Label>
                <div className="flex items-center gap-2">
                  <Input value={shortUrl} readOnly className="border-gray-300 bg-gray-50" />
                  <Button
                    onClick={() => {
                      navigator.clipboard.writeText(shortUrl)
                      toast({
                        title: "Copied!",
                        description: "URL copied to clipboard",
                      })
                    }}
                    variant="outline"
                  >
                    Copy
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
