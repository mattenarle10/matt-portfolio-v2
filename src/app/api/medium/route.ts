import { NextResponse } from "next/server"
import { fetchMediumPosts, mergeMediumArchive } from "@/lib/medium"

export const revalidate = 1800

export async function GET() {
  const recentPosts = await fetchMediumPosts().catch(() => [])
  return NextResponse.json(mergeMediumArchive(recentPosts))
}
