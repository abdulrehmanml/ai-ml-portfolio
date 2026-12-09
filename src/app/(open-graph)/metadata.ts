import type { Metadata } from "next"
import { headers } from "next/headers"

import { shareImageSize, sharePreviews, whatsAppImageName, whatsAppImageSize } from "./previews"

export const defaultShareMetadata = {
  openGraph: {
    type: "website",
    siteName: "Abdul Rehman Portfolio",
    title: "Abdul Rehman | AI Engineer",
    description:
      "Practical AI applications, machine learning projects, and deployment workflows.",
    locale: "en_PK",
  },
  twitter: {
    card: "summary",
    title: "Abdul Rehman | AI Engineer",
    description:
      "Machine learning, generative AI, and practical AI application development.",
  },
} satisfies Pick<Metadata, "openGraph" | "twitter">

export async function shareMetadata(path: string): Promise<Pick<Metadata, "openGraph" | "twitter">> {
  const preview = sharePreviews.find((item) => item.path === path)
  if (!preview) return {}

  const { title, description, alt } = preview
  const image = { url: `/share-images/${preview.image}`, alt, ...shareImageSize }

  const userAgent = (await headers()).get("user-agent") ?? ""
  const openGraphImage = /\bWhatsApp\b/i.test(userAgent)
    ? {
        url: `/images/social/${whatsAppImageName(preview.image)}`,
        alt: preview.whatsAppAlt,
        ...whatsAppImageSize,
        type: "image/png",
      }
    : image

  return {
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: "Abdul Rehman Portfolio",
      title,
      description,
      url: path,
      images: [openGraphImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
