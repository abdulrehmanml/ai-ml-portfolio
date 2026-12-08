import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { FadeIn } from "@/components/animations/fade-in"
import { SlideUp } from "@/components/animations/slide-up"
import { Container } from "@/components/layout/container"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { Section } from "@/components/layout/section"
import { projects } from "@/data/projects"
import { ProjectCard } from "@/components/project-card/project-card"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"
import type { Project } from "@/types"
import { serviceContactHref, type Service } from "@/data/services"
import { ContactCard } from "@/components/layout/contact-card"

type ServiceDetailProps = { service: Service }

export function ServiceDetail({ service }: ServiceDetailProps) {
  const Icon = service.icon
  const contactHref = serviceContactHref(service.slug)

  const longestCapability = service.capabilities.reduce(
    (longest, capability) =>
      capability.length > longest.length ? capability : longest,
    "",
  )

  const relatedProjects = service.projectSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => project !== undefined)

  return (
    <>
      <Navbar contactHref={contactHref} />

      <main className="bg-background">
        {/* Hero */}
        <Section id="service-hero" className="pt-24 min-[390px]:pt-26 min-[560px]:pt-24 lg:pt-28 xl:pt-32 2xl:pt-36">
          <Container className="@container/service-hero">
            <FadeIn>
              <div className="pt-0 min-[560px]:pt-10 lg:pt-0">
                <Link
                  href="/#services"
                  className="group inline-flex w-fit items-center gap-2 rounded-md px-1 py-1 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <ArrowLeft
                    className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  Back to Services
                </Link>
              </div>
            </FadeIn>

            <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-8 min-[560px]:mt-8 lg:mt-4 lg:pt-12 @min-[55rem]/service-hero:grid-cols-[minmax(0,1fr)_clamp(19rem,32%,28rem)] @min-[55rem]/service-hero:items-center">
              <SlideUp className="min-w-0 text-left">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-primary">
                    {service.number}
                  </span>

                  <span
                    className="h-px w-12 shrink-0 bg-accent/40 dark:bg-primary/70"
                    aria-hidden="true"
                  />

                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {service.specialty}
                  </span>
                </div>

                <h1 className="page-heading mt-5 w-full min-w-0 text-primary">
                  {service.title}
                </h1>

                <p className="intro-copy mt-6 w-full min-w-0 text-left">
                  {service.description}
                </p>
              </SlideUp>

              <FadeIn>
                <div className="w-full max-w-md @min-[55rem]/service-hero:max-w-none">
                  <div className="project-card-shadow group relative w-full overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-[0_12px_32px_-16px_var(--primary)] min-[560px]:p-7">
                    <div
                      className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r border-t border-primary/35 transition-all duration-300 group-hover:h-10 group-hover:w-10 group-hover:border-primary/60"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l border-accent/30 transition-all duration-300 group-hover:h-10 group-hover:w-10 group-hover:border-accent/50"
                      aria-hidden="true"
                    />

                    <div className="relative">
                      <div className="flex w-full min-w-0 flex-wrap items-center gap-4">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/15 group-hover:shadow-[0_6px_20px_-10px_var(--primary)]">
                          <Icon
                            className="size-5 transition-transform duration-300 group-hover:scale-105"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="min-w-[min(100%,6rem)] flex-1 wrap-anywhere text-sm font-medium uppercase tracking-[0.09em] text-primary transition-colors duration-300 group-hover:text-primary min-[560px]:text-base">
                          {service.title}
                        </p>
                      </div>
                    </div>
                    <div
                      className="mt-5 h-px w-12 bg-accent/40 transition-all duration-300 group-hover:w-16 group-hover:bg-primary/60"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-left text-sm leading-6 text-muted-foreground">
                      {service.detailCardDescription}
                    </p>
                    <div className="mt-6 border-t border-border pt-4">
                      <p className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-300 group-hover:text-muted-foreground">
                        {service.technologies
                          .slice(0, 3)
                          .map((technology, index) => (
                            <span key={technology} className="min-w-0 wrap-anywhere">
                              {index > 0 && (
                                <span
                                  className="mr-2 text-primary"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                              )}
                              {technology}
                            </span>
                          ))}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* Capabilities */}
        <Section id="what-i-can-do">
          <Container>
            <FadeIn>
              <div className="w-full max-w-none text-left">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  What I Can Do
                </p>

                <h2 className="mt-4 w-full min-w-0 text-left section-heading">
                  What I can <span className="text-primary">help with</span>
                </h2>
              </div>
            </FadeIn>

            <StaggerContainer className="mx-auto mt-10 grid w-fit max-w-full grid-cols-1 gap-x-12 gap-y-8 min-[560px]:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((capability, index) => (
                <StaggerItem key={capability}>
                  <div className="group relative mx-auto h-full w-full border-t-2 border-border/80 px-3 pt-5 transition-colors duration-200 hover:border-primary lg:w-auto lg:px-4">
                    <span
                      className="invisible block h-0 overflow-hidden whitespace-nowrap text-base font-semibold tracking-tight"
                      aria-hidden="true"
                    >
                      {longestCapability}
                    </span>                  
                    <div className="pl-4 min-[560px]:pl-6 lg:pl-0">
                      <span className="font-mono text-xs font-medium text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 wrap-anywhere text-base font-semibold tracking-tight transition-colors duration-200 group-hover:text-primary">
                        {capability}
                      </h3>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* Process */}
        <Section id="how-i-work">
          <Container>
            <div className="@container/workflow w-full">
              <div className="grid min-w-0 items-start gap-y-8 @min-[46rem]/workflow:grid-cols-2 @min-[46rem]/workflow:gap-x-12 @min-[60rem]/workflow:gap-x-16">
                <FadeIn>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                    How I Work
                  </p>
                  <h2 className="section-heading mt-4">
                    How the <span className="text-primary">project works</span>
                  </h2>
                </FadeIn>
                <StaggerContainer className="grid w-fit min-w-0 max-w-full">
                  {service.process.map((step, index) => (
                    <StaggerItem key={step}>
                      <div className="group grid min-w-0 grid-cols-[2ch_minmax(0,1fr)] items-baseline gap-x-3 border-t-2 border-border/80 px-2 py-4">
                        <span className="font-mono text-xs font-medium text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <p className="min-w-0 wrap-anywhere text-sm font-medium leading-6 transition-colors duration-200 group-hover:text-primary min-[560px]:text-base">
                          {step}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* Tools */}
        <Section id="tools-technologies">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Tools & Technologies
                </p>
                        
                <h2 className="mt-4 w-full min-w-0 section-heading">
                  Technologies used{" "}
                  <span className="text-primary">across the workflow</span>
                </h2>
              </div>
            </FadeIn>
                        
            <div className="mx-auto mt-10 w-full max-w-3xl px-4 min-[560px]:px-6 lg:px-0">
              <StaggerContainer className="flex flex-wrap justify-center gap-x-3 gap-y-6">
                {service.technologies.map((technology) => (
                  <StaggerItem key={technology}>
                    <span className="rounded-lg border border-border bg-card px-4 py-2.5 font-mono text-xs text-muted-foreground shadow-[0_2px_8px_-6px_var(--primary)] transition-colors duration-200 hover:border-primary/40 hover:text-primary">
                      {technology}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* Relevant Work */}
        <Section id="relevant-work">
          <Container>
            <FadeIn>
              <div className="mx-auto w-full max-w-none text-left">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Relevant Work
                </p>

                <h2 className="mt-4 w-full min-w-0 text-left section-heading">
                  Related projects{" "}
                  <span className="text-primary">from my portfolio</span>
                </h2>
              </div>
            </FadeIn>
            {relatedProjects.length > 0 ? (
              <div className="mx-auto mt-10 flex w-full max-w-6xl flex-wrap justify-center gap-4 px-4 min-[560px]:px-0">
                {relatedProjects.map((project) => (
                  <div
                    key={project.slug}
                    className={[
                      "w-full min-w-0 max-w-105",
                      relatedProjects.length >= 2
                        ? "min-[560px]:w-[calc(50%-0.5rem)]"
                        : "",
                      relatedProjects.length >= 3
                        ? "min-[1280px]:w-[calc(33.333%-0.667rem)]"
                        : "",
                    ].join(" ")}
                  >
                    <ProjectCard project={project} showImage={false} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 max-w-2xl border-t border-border pt-6">
                <p className="text-sm leading-6 text-muted-foreground">
                  Relevant project work will be added here as the portfolio expands.
                </p>
              </div>
            )}
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* CTA */}
        <ContactCard
          id="service-cta"
          label="Start a Project"
          heading="Need help with"
          highlight={`${service.title}?`}
          description="Share the problem, requirements, or project details and we can discuss the right approach."
          href={contactHref}
          ctaLocation="service_page"
        />

      </main>

      <Footer />
    </>
  )
}
