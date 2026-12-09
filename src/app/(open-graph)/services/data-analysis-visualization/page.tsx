import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { dataPreparationSlug, services } from "@/data/services"
import { ServiceDetail } from "@/app/services/[slug]/_views/service-detail"
import { serviceMetadata } from "../_metadata"

// The same URL serves different preview images, so its HTML must not be cached across crawlers.
export const dynamic = "force-dynamic"

function getService() {
  return services.find((service) => service.slug === dataPreparationSlug) ?? notFound()
}

export async function generateMetadata(): Promise<Metadata> {
  return serviceMetadata(getService())
}

export default function DataPreparationPage() {
  return <ServiceDetail service={getService()} />
}
