import { createShortUrl } from "@/lib/db-utils"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { originalUrl, customShortCode } = body

    if (!originalUrl) {
      return NextResponse.json({ success: false, error: "Original URL is required" }, { status: 400 })
    }

    // Validate URL format
    try {
      new URL(originalUrl)
    } catch {
      return NextResponse.json({ success: false, error: "Invalid URL format" }, { status: 400 })
    }

    const result = await createShortUrl(originalUrl, customShortCode)

    if (result.success) {
      return NextResponse.json({
        success: true,
        shortCode: result.shortCode,
      })
    } else {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Error in shorten API:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
