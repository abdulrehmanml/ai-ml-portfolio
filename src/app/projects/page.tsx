import type { Metadata } from "next"
import { shareMetadata } from "@/app/(open-graph)/metadata"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { FadeIn } from "@/components/animations/fade-in"
import { SlideUp } from "@/components/animations/slide-up"
import { Container } from "@/components/layout/container"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { Section } from "@/components/layout/section"
import { ProjectCard } from "@/components/project-card/project-card"
import { projects } from "@/data/projects"
import { SectionDivider } from "@/components/ui/section-divider"

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await shareMetadata("/projects")),
    alternates: { canonical: "/projects" },
    title: "Machine Learning & Generative AI Projects",
    description:
      "Explore customer churn prediction, sentiment analysis, and a RAG agronomy assistant, with demos, source code, and case studies.",
  }
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-background">
        {/* Hero */}
        <Section
          id="projects-hero"
          className="pt-28 min-[560px]:pt-32 lg:pt-28"
        >
          <Container>
            <FadeIn>
              <Link
                href="/"
                className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
              >
                <ArrowRight
                  className="size-4 rotate-180 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                Back to Home
              </Link>
            </FadeIn>

            <div className="mt-6 min-[560px]:mt-8 lg:mt-4 lg:pt-12">
              <FadeIn>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Projects
                </p>
              </FadeIn>

              <FadeIn>
                <div
                  className="h-px w-12 shrink-0 bg-accent/40 dark:bg-primary/70"
                  aria-hidden="true"
                />
              </FadeIn>

              <SlideUp>
                <h1 className="page-heading mt-5 w-full text-primary">
                  Machine Learning &amp; Generative AI Projects
                </h1>
                <p className="intro-copy mt-4">
                  Try a prediction or language application, explore a sales analysis,
                  or review an AWS infrastructure project.
                </p>
              </SlideUp>
            </div>
          </Container>
        </Section>

        {/* Divider */}
        <SectionDivider />

        {/* All Projects */}
        <Section id="all-projects">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  All Projects
                </p>

                <h2 className="mt-4 w-full min-w-0 section-heading text-primary">
                  Case Studies
                </h2>
              </div>
            </FadeIn>
            <div className="mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 justify-items-center gap-x-6 gap-y-7 min-[560px]:grid-cols-4 min-[560px]:gap-x-7 min-[560px]:gap-y-8 lg:grid-cols-6">
              {projects.map((project, index) => {
                const isLastProject = index === projects.length - 1
                const isPenultimateProject = index === projects.length - 2
              
                const desktopRemainder = projects.length % 3
              
                const centerLastTabletCard =
                  projects.length % 2 === 1 && isLastProject
              
                const desktopSingleCard =
                  desktopRemainder === 1 && isLastProject
              
                const desktopPairCard =
                  desktopRemainder === 2 &&
                  (isPenultimateProject || isLastProject)
              
                let desktopPairPosition = ""
              
                if (desktopPairCard) {
                  desktopPairPosition = isPenultimateProject
                    ? "lg:col-start-2"
                    : "lg:col-start-4"
                }
              
                let tabletPosition = ""
              
                if (centerLastTabletCard) {
                  tabletPosition =
                    desktopRemainder === 0
                      ? "min-[560px]:col-start-2 lg:col-start-auto"
                      : "min-[560px]:col-start-2"
                }
              
                return (
                  <div
                    key={project.slug}
                    className={[
                      "col-span-1 w-full min-w-0 max-w-[384px] min-[560px]:col-span-2",
                      tabletPosition,
                      desktopSingleCard ? "lg:col-start-3" : "",
                      desktopPairPosition,
                    ].join(" ")}
                  >
                    <ProjectCard project={project} compact />
                  </div>
                )
              })}
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  )
}
