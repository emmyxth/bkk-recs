export type Tag = "go" | "eat" | "do"

export interface Activity {
  id: number
  name: string
  description: string | null
  tags: Tag[]
  link: string | null
  image_urls: string[]
  created_at: string
  updated_at: string
}