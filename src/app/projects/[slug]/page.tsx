import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ProjectDetail } from "./_views/project-detail"
import { projects } from "@/data/projects"
import { shareMetadata } from "@/app/(open-graph)/metadata"

type ProjectRouteProps = {
  params: Promise<{
    slug: string
  }>
}

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params

  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return {}
  }

  return {
    ...(await shareMetadata(project.href)),
    alternates: { canonical: project.href },
    title: project.searchTitle ?? project.title,
    description: project.searchDescription,
  }
}

export default async function ProjectRoute({ params }: ProjectRouteProps) {
  const { slug } = await params

  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  return <ProjectDetail project={project} />
}
