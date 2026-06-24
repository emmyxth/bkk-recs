import type { Activity } from "../types/activity"

const BASE = "http://localhost:3000/api/v1"

export async function getActivities(tag?: string): Promise<Activity[]> {
  const url = tag ? `${BASE}/activities?tag=${tag}` : `${BASE}/activities`
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to fetch activities")
  return res.json()
}

export async function getActivity(id: number): Promise<Activity> {
  const res = await fetch(`${BASE}/activities/${id}`)
  if (!res.ok) throw new Error("Failed to fetch activity")
  return res.json()
}