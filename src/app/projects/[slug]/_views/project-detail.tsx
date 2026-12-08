import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, MoveRight } from "lucide-react"
import { FadeIn } from "@/components/animations/fade-in"
import { SlideUp } from "@/components/animations/slide-up"
import { Container } from "@/components/layout/container"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { Section } from "@/components/layout/section"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"
import type { Project } from "@/types"
import { services, serviceContactHref } from "@/data/services"
import { ContactCard } from "@/components/layout/contact-card"
import { SectionDivider } from "@/components/ui/section-divider"
import { CaseStudySection } from "./case-study-section"

type ProjectDetailProps = {
  project: Project
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const inquiryService = services.find(
    (service) => service.projectInquirySubject && service.projectSlugs.includes(project.slug),
  )
  const contactHref = inquiryService ? serviceContactHref(inquiryService.slug) : "/#contact"
  const longestKeyWork = project.keyWork.reduce(
    (longest, item) =>
      item.length > longest.length ? item : longest,
    "",
  )


  const projectLinksHeadingAccent = (
    project.projectLinksDescription ?? "project resources"
  ).replace(/^Explore the\s*/i, "")
  
  return (
    <>
      <Navbar contactHref={contactHref} />

      <main className="bg-background">
        {/* Project Hero */}
        <Section
          id="project-hero"
          className="pt-24 min-[390px]:pt-26 min-[560px]:pt-24 lg:pt-28 xl:pt-32 2xl:pt-36"
        >
          <Container>
            {/* Back navigation */}
            <FadeIn>
              <div className="pt-0 min-[560px]:pt-10 lg:pt-0">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                >
                  <ArrowLeft
                    className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  Back to Projects
                </Link>
              </div>
            </FadeIn>          
            {/* Project information and preview */}
            <div className="mx-auto mt-6 grid w-full max-w-360 min-w-0 grid-cols-1 gap-10 min-[560px]:mt-8 lg:mt-4 lg:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] lg:items-center lg:gap-x-[clamp(24px,3.5vw,64px)]">
              {/* Project information */}
              <SlideUp>
                <div className="lg:flex lg:h-full lg:items-center">
                  <div className="w-full">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="font-mono text-sm font-medium uppercase tracking-[0.14em] text-primary">
                        Project
                      </span>
          
                      <span
                        className="h-px w-12 shrink-0 bg-accent/40 dark:bg-primary/70"
                        aria-hidden="true"
                      />
        
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {project.category}
                      </span>
                    </div>
          
                    <h1 className="page-heading mt-5 w-full min-w-0 text-balance text-primary">
                      {project.title}
                    </h1>
          
                    <p className="intro-copy mt-6 w-full min-w-0 text-left">
                      {project.description}
                    </p>
                  </div>
                </div>
              </SlideUp>
          
              {/* Project preview */}
              <FadeIn>
                <div className="mx-auto w-full max-w-[320px] min-[560px]:max-w-90 lg:mx-0 lg:ml-auto lg:max-w-100">
                  <div className="group relative w-full overflow-hidden rounded-xl border border-border shadow-[0_12px_32px_-20px_var(--primary)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_12px_32px_-10px_var(--primary)]">
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      width={800}
                      height={500}
                      sizes="(min-width: 1024px) 400px, (min-width: 560px) 360px, 320px"
                      className="block h-auto w-full rounded-xl object-contain"
                      priority
                    />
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

        <CaseStudySection
          id="problem-solution"
          label="Problem & Solution"
          heading="From a defined problem"
          accent="to a practical solution"
          entries={[
            { label: "Problem", title: "What was the objective?", body: project.problem },
            { label: "Solution", title: "What was built?", body: project.solution },
          ]}
        />

        <SectionDivider />

        {project.outcome?.verified && (
          <>
            <Section id="project-outcome" aria-labelledby="project-outcome-heading">
              <Container>
                <FadeIn>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                    Outcome
                  </p>
                  <h2 id="project-outcome-heading" className="section-heading mt-4">
                    {project.outcome.headline}{" "}
                    <span className="text-primary">{project.outcome.headlineAccent}</span>
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground min-[560px]:text-base lg:text-[15px]">
                    {project.outcome.summary}
                  </p>
                </FadeIn>
              </Container>
            </Section>
            <SectionDivider />
          </>
        )}

        {/* Approach / Workflow */}
        <Section id="project-workflow">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Approach / Workflow
                </p>

                <h2 className="mt-4 w-full min-w-0 section-heading">
                  How the project moves{" "}
                  <span className="text-primary">from input to outcome</span>
                </h2>
              </div>
            </FadeIn>

            <div className="@container mx-auto w-full max-w-6xl">
              <StaggerContainer className="mt-12 flex flex-col items-center @6xl:mt-14 @6xl:flex-row @6xl:items-start @6xl:gap-2">
                {project.workflow.map((step, index) => (
                  <React.Fragment key={`${step}-${index}`}>
                    <StaggerItem className="min-w-0 max-w-full @6xl:flex-auto">
                      <div className="group flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1">
                        <div className="flex size-12 items-center justify-center rounded-full border border-border bg-background font-mono text-xs font-medium text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_-8px_var(--primary)]">
                          {String(index + 1).padStart(2, "0")}
                        </div>

                        <h3 className="mt-4 max-w-full wrap-break-word text-base font-semibold leading-6 tracking-tight transition-colors duration-200 group-hover:text-primary @6xl:mt-6">
                          {step}
                        </h3>
                      </div>
                    </StaggerItem>

                    {index < project.workflow.length - 1 && (
                      <div
                        className="flex h-12 shrink-0 items-center justify-center @6xl:w-10"
                        aria-hidden="true"
                      >
                        <MoveRight
                          className="size-5 rotate-90 text-muted-foreground transition-all duration-300 hover:translate-y-1 hover:text-primary @6xl:h-7 @6xl:w-full @6xl:rotate-0 @6xl:hover:translate-x-1 @6xl:hover:translate-y-0"
                          strokeWidth={1.5}
                        />
                      </div>
                    )}
                  </React.Fragment>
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

        {/* Tools & Technologies */}
        <Section id="technology-stack">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Tools & Technologies
                </p>

                <h2 className="mt-4 w-full min-w-0 section-heading">
                  Technologies used to{" "}
                  <span className="text-primary">build the project</span>
                </h2>
              </div>
            </FadeIn>
            <div className="mx-auto mt-10 w-full max-w-3xl px-4 min-[560px]:px-6 lg:px-0">
              <StaggerContainer className="flex flex-wrap justify-center gap-x-3 gap-y-6">
                {project.technologies.map((technology) => (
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

        {/* Key Work / Technical Details */}
        <Section id="key-work">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Key Work
                </p>

                <h2 className="mt-4 w-full min-w-0 max-w-5xl section-heading">
                  What went into{" "}
                  <span className="text-primary">building the project</span>
                </h2>
              </div>
            </FadeIn>
              <StaggerContainer className="mx-auto mt-10 grid w-fit max-w-full grid-cols-1 justify-items-center gap-x-6 gap-y-7 min-[560px]:grid-cols-2 min-[560px]:gap-x-7 min-[560px]:gap-y-8 lg:grid-cols-4">
                {project.keyWork.map((item, index) => (
                  <StaggerItem key={`${item}-${index}`} className="min-w-0 max-w-full">
                    <div className="group mx-auto w-fit max-w-full border-t-2 border-border/80 px-3 pt-5 transition-colors duration-200 hover:border-primary">
                      <span
                        className="invisible block h-0 overflow-hidden whitespace-nowrap text-base font-medium leading-6 tracking-tight"
                        aria-hidden="true"
                      >
                        {longestKeyWork}
                      </span>
                
                      <span className="font-mono text-xs font-medium tracking-[0.12em] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                
                      <h3 className="mt-4 wrap-anywhere text-base font-medium leading-6 tracking-tight transition-colors duration-200 group-hover:text-primary">
                        {item}
                      </h3>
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

        {/* Project Preview */}
        <Section id="project-preview">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Project Preview
                </p>

                <h2 className="mt-4 w-full min-w-0 max-w-5xl section-heading">
                  A closer look{" "}
                  <span className="text-primary">at {project.previewCaption}</span>
                </h2>
              </div>
            </FadeIn>

            <SlideUp>
              <div className="mt-10 flex justify-center px-4 min-[560px]:px-6 lg:px-0">
                <div className="group w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card p-3 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_12px_32px_-16px_var(--primary)] min-[560px]:p-4">
                  <div className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      width={1200}
                      height={750}
                      sizes="(min-width: 1024px) 48rem, (min-width: 560px) 85vw, 92vw"
                      className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>
            </SlideUp>
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* Project Links */}
        <Section id="project-links">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Project Links
                </p>
                <h2 className="mt-4 w-full min-w-0 section-heading text-foreground">
                  Explore the{" "}
                  <span className="text-primary">
                    {projectLinksHeadingAccent}
                  </span>
                </h2>
              </div>
            </FadeIn>
              <StaggerContainer className="mx-0 mt-8 grid w-full max-w-116 grid-cols-[repeat(auto-fit,minmax(0,min(100%,12rem)))] justify-items-start gap-x-5 gap-y-5 px-4 min-[560px]:px-6">
                <StaggerItem className="w-full max-w-48">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block w-full border-t-2 border-border/80 py-4 pl-3 transition-colors duration-200 hover:border-primary"
                >
                  <div className="inline-flex max-w-full items-center wrap-anywhere">
                    <div>
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary transition-colors duration-200 group-hover:text-primary">
                        Repository
                      </p>
                      <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
                        View Repository
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="ml-1 size-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </StaggerItem>

              {project.documentationUrl ? (
                <StaggerItem className="w-full max-w-48">
                  <a
                    href={project.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block w-full border-t-2 border-border/80 py-4 pl-3 transition-colors duration-200 hover:border-primary"
                  >
                    <div className="inline-flex max-w-full items-center wrap-anywhere">
                      <div>
                        <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary transition-colors duration-200 group-hover:text-primary">
                          Documentation
                        </p>

                        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
                          View Documentation
                        </h3>
                      </div>

                      <ArrowUpRight
                        className="ml-1 size-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </StaggerItem>
              ) : project.liveDemoUrl ? (
                <StaggerItem className="w-full max-w-48">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block w-full border-t-2 border-border/80 py-4 pl-3 transition-colors duration-200 hover:border-primary"
                  >
                    <div className="inline-flex max-w-full items-center wrap-anywhere">
                      <div>
                        <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary transition-colors duration-200 group-hover:text-primary">
                          Live Application
                        </p>

                        <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
                          Open Application
                        </h3>
                      </div>

                      <ArrowUpRight
                        className="ml-1 size-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </StaggerItem>
              ) : null}
            </StaggerContainer>
          </Container>
        </Section>

        {/* Divider */}
        <div
          className="mx-auto h-px w-3/4 bg-linear-to-r from-transparent via-accent/35 to-transparent dark:via-[#70C9C2]/70"
          aria-hidden="true"
        />

        {/* Project CTA */}
        <ContactCard
          id="project-cta"
          label="HAVE A PROJECT?"
          heading={inquiryService ? "Discuss" : "Let's build"}
          highlight={inquiryService?.projectInquirySubject ?? "something useful"}
          description="Have a problem, dataset, or application idea? Let's discuss the right approach."
          ctaLocation="project_page"
          href={contactHref}
        />

      </main>

      <Footer />
    </>
  )
}
