import type { Metadata } from "next"
import HomePage from "./_home-page/home-page"
import { shareMetadata } from "@/app/(open-graph)/metadata"

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await shareMetadata("/")),
    alternates: { canonical: "/" },
  }
}

export default function Home() {
  return <HomePage />
}
