import type { Metadata } from "next"
import HomePage from "./_home-page/home-page"
import { shareMetadata } from "@/lib/share-previews"

export const metadata: Metadata = {
  ...shareMetadata("/"),
  alternates: { canonical: "/" },
}

export default function Home() {
  return <HomePage />
}
