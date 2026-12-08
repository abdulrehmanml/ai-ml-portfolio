import type { Metadata } from "next"
import HomePage from "./_home-page/home-page"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return <HomePage />
}
