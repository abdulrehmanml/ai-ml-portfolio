import type { Metadata } from "next"

import type { Service } from "@/data/services"
import { shareMetadata } from "@/app/(open-graph)/metadata"

export async function serviceMetadata(service: Service): Promise<Metadata> {
  const path = `/services/${service.slug}`
  return {
    ...(await shareMetadata(path)),
    alternates: { canonical: path },
    title: service.title,
    description: service.shortDescription,
  }
}
