export interface UrlDocument {
  _id?: string
  originalUrl: string
  shortCode: string
  createdAt: Date
  clicks: number
}

export const URL_COLLECTION = "urls"
