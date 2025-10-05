import clientPromise from "./mongodb"
import { URL_COLLECTION, type UrlDocument } from "./models/url"

export async function createShortUrl(
  originalUrl: string,
  customShortCode?: string,
): Promise<{ shortCode: string; success: boolean; error?: string }> {
  try {
    const client = await clientPromise
    const db = client.db("bitlinks")
    const collection = db.collection<UrlDocument>(URL_COLLECTION)

    // Generate short code if not provided
    const shortCode = customShortCode || generateShortCode()

    // Check if short code already exists
    const existing = await collection.findOne({ shortCode })
    if (existing) {
      return {
        shortCode: "",
        success: false,
        error: "Short code already exists. Please try another one.",
      }
    }

    // Create new URL document
    await collection.insertOne({
      originalUrl,
      shortCode,
      createdAt: new Date(),
      clicks: 0,
    })

    return { shortCode, success: true }
  } catch (error) {
    console.error("[v0] Error creating short URL:", error)
    return {
      shortCode: "",
      success: false,
      error: "Failed to create short URL",
    }
  }
}

export async function getOriginalUrl(shortCode: string): Promise<string | null> {
  try {
    const client = await clientPromise
    const db = client.db("bitlinks")
    const collection = db.collection<UrlDocument>(URL_COLLECTION)

    const urlDoc = await collection.findOne({ shortCode })

    if (urlDoc) {
      // Increment click count
      await collection.updateOne({ shortCode }, { $inc: { clicks: 1 } })
      return urlDoc.originalUrl
    }

    return null
  } catch (error) {
    console.error("[v0] Error getting original URL:", error)
    return null
  }
}

function generateShortCode(length = 6): string {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let result = ""
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}
