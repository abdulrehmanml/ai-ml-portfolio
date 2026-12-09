import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ServiceDetail } from "./_views/service-detail"
import { services } from "@/data/services"
import { serviceMetadata } from "@/app/(open-graph)/services/_metadata"

type ServiceRouteProps = {
  params: Promise<{
    slug: string
  }>
}

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return {}
  }

  return serviceMetadata(service)
}

export default async function ServiceRoute({ params }: ServiceRouteProps) {
  const { slug } = await params

  const service = services.find((item) => item.slug === slug)

  if (!service) {
    notFound()
  }

  return <ServiceDetail service={service} />
}
