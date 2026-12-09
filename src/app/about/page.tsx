import type { Metadata } from "next"
import { shareMetadata } from "@/app/(open-graph)/metadata"
import Image from "next/image"

import { FadeIn } from "@/components/animations/fade-in"
import { SlideUp } from "@/components/animations/slide-up"
import { Container } from "@/components/layout/container"
import { ContactCard } from "@/components/layout/contact-card"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { Section } from "@/components/layout/section"
import { projects } from "@/data/projects"
import { ProjectCard } from "@/components/project-card/project-card"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"
import { SectionDivider } from "@/components/ui/section-divider"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await shareMetadata("/about")),
    alternates: { canonical: "/about" },
    title: { absolute: "About Abdul Rehman | Applied AI Developer" },
    description:
      "Meet Abdul Rehman, an Applied AI Developer studying Artificial Intelligence. Explore how he builds and evaluates predictive models and document assistants.",
  }
}

export default function AboutPage() {
  const selectedProjectSlugs = [
    "customer-churn-prediction",
    "agrofarm-ai",
    "sentiment-analysis",
  ]
  const selectedProjects = selectedProjectSlugs.flatMap((slug) =>
    projects.filter((project) => project.slug === slug),
  )

  return (
    <>
      <Navbar />

      <main className="bg-background">
        <Section
          id="about-introduction"
          className="pt-26 sm:pt-32 lg:pt-24 xl:pt-28 2xl:pt-36"
        >
          <Container>
            <div className="grid min-w-0 grid-cols-1 items-center gap-8 min-[560px]:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
              {/* Introduction */}
              <SlideUp>
                <div className="min-w-0 max-w-5xl">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                    About Me
                  </p>

                  <h1 className="page-heading mt-4">
                    I&apos;m Abdul Rehman
                  </h1>

                  <p className="intro-copy mt-6 text-left">
                    I’m an Applied AI Developer studying Artificial Intelligence.
                    I build predictive models and document assistants, then test
                    their predictions and answers against real examples.
                  </p>

                  <div className="mt-7">
                    <Link
                      href="https://abdulrehmanml.github.io/abdul-rehman-cv/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-[0_8px_24px_-8px_var(--primary)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      View CV
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </SlideUp>

              <FadeIn>
                <div className="relative mx-auto w-full max-w-[clamp(15rem,76vw,28rem)] pb-8 min-[560px]:pb-10 lg:pr-8">
                  <div
                    className="pointer-events-none absolute -right-1 -top-1 z-10 h-10 w-10 border-r border-t border-primary/50"
                    aria-hidden="true"
                  />

                  <div
                    className="pointer-events-none absolute -bottom-1 -left-1 z-10 h-10 w-10 border-b border-l border-accent/40"
                    aria-hidden="true"
                  />

                  <div
                    className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l border-t border-primary/30"
                    aria-hidden="true"
                  />

                  <div
                    className="pointer-events-none absolute bottom-3 right-3 z-10 h-5 w-5 border-b border-r border-accent/30"
                    aria-hidden="true"
                  />

                  <div
                    className="pointer-events-none absolute -right-1 top-1/2 z-10 h-px w-12 bg-primary/50 motion-safe:animate-pulse"
                    aria-hidden="true"
                  />

                  <div className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_12px_32px_-16px_var(--primary)]">
                    <Image
                      src="/images/portraits/abdul-rehman-about.png"
                      alt="Abdul Rehman"
                      width={640}
                      height={640}
                      className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      priority
                    />

                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-primary/30 motion-safe:animate-pulse"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </Container>
        </Section>

        {/* Section Divider */}
          <SectionDivider />

        {/* My Approach */}
        <Section id="my-approach">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  My Approach
                </p>

                <h2 className="mt-4 w-full min-w-0 max-w-5xl section-heading">
                  How I build{" "}
                  <span className="text-primary">and test AI applications</span>
                </h2>

                <p className="intro-copy mt-4 w-full text-left">
                  I start with the decision or task the application needs to
                  support. That guides the data I use, the approach I take, and
                  how I check the results.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer className="mt-12 grid gap-8 min-[560px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {[
                {
                  number: "01",
                  title: "Define the problem",
                  description:
                    "Understand the objective, requirements, constraints, and what the solution needs to achieve.",
                },
                {
                  number: "02",
                  title: "Prepare the data",
                  description:
                    "Check the quality of the available records or documents and prepare them for modeling or retrieval.",
                },
                {
                  number: "03",
                  title: "Build and evaluate",
                  description:
                    "Compare predictions with known outcomes or check an assistant’s answers against its source documents.",
                },
                {
                  number: "04",
                  title: "Test the application",
                  description:
                    "Run realistic examples through the interface and check what happens when inputs are missing or unclear.",
                },
              ].map((step) => (
                <StaggerItem key={step.number}>
                  <div className="group relative h-full border-t-2 border-border/80 px-4 pt-5 transition-colors duration-200 hover:border-primary">
                    <span className="font-mono text-xs font-medium tracking-[0.12em] text-primary">
                      {step.number}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight transition-colors duration-200 group-hover:text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-left text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Container>
        </Section>

        {/* Section Divider */}
        <SectionDivider />

        {/* Core Expertise */}
        <Section id="core-expertise">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Core Expertise
                </p>

                <h2 className="mt-4 w-full min-w-0 max-w-none section-heading">
                  Technical capabilities for{" "}
                  <span className="text-primary">
                    building AI/ML solutions
                  </span>
                </h2>

                <p className="intro-copy mt-4 w-full text-left">
                  My work spans preparing data, training predictive models, and
                  building applications that answer questions from documents.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer className="mx-auto mt-12 grid w-full max-w-md grid-cols-1 gap-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-7">
              {[
                {
                  number: "01",
                  title: "Machine Learning",
                  description:
                    "Apply supervised learning techniques to transform structured data into predictive models, with attention to preprocessing, evaluation, and model performance.",
                  skills: ["Python", "NumPy", "Pandas", "Scikit-learn"],
                },
                {
                  number: "02",
                  title: "Generative AI & RAG",
                  description:
                    "Connect language models to document collections so an assistant can retrieve relevant passages and use them to answer questions.",
                  skills: ["Gemini", "ChromaDB", "RAG"],
                },
                {
                  number: "03",
                  title: "Data Analysis",
                  description:
                    "Work with structured datasets through preprocessing, exploratory analysis, statistical inspection, and visualization to understand patterns and prepare data for modeling.",
                  skills: [
                    "EDA",
                    "Matplotlib",
                    "Seaborn",
                    "Data Visualization",
                  ],
                },
                {
                  number: "04",
                  title: "AI Applications",
                  description:
                    "Build interfaces where people can enter data, run a prediction, or ask a document assistant a question.",
                  skills: ["Streamlit", "Python", "Joblib"],
                },
              ].map((item) => (
                <StaggerItem key={item.number} className="min-w-0">
                  <div className="project-card-shadow min-w-0 h-full rounded-2xl">
                    <div className="group relative h-full rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card hover:shadow-[0_12px_32px_-16px_var(--primary)] min-[560px]:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-mono text-xs font-medium tracking-[0.12em] text-primary">
                          {item.number}
                        </span>

                        <span className="size-2 rounded-full bg-primary/40 transition-all duration-300 group-hover:scale-125 group-hover:bg-primary" />
                      </div>

                      <h3 className="mt-5 text-xl font-semibold tracking-tight">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-left text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="mt-5 flex flex-wrap justify-start gap-1 min-[560px]:gap-2 lg:justify-center">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="shrink-0 rounded-md border border-border bg-card px-2 py-1 font-mono text-[10px] text-muted-foreground transition-all duration-300 group-hover:border-primary/20 group-hover:text-foreground min-[560px]:px-2.5 min-[560px]:text-[11px]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Container>
        </Section>

        {/* Section Divider */}
        <SectionDivider />

        {/* Technical Toolkit */}
        <Section id="technical-toolkit">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Technical Toolkit
                </p>

                <h2 className="mt-4 w-full min-w-0 section-heading">
                  Tools I use to build{" "}
                  <span className="text-primary">
                    and test AI applications
                  </span>
                </h2>

                <p className="intro-copy mt-4 w-full text-left">
                  I use these tools to explore data, train models, retrieve documents, and build application interfaces.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer className="mx-auto mt-12 w-fit max-w-full">
              {[
                {
                  category: "Programming",
                  tools: ["Python · C++ · SQL"],
                },
                {
                  category: "Data",
                  tools: ["NumPy · Pandas · Matplotlib · Seaborn"],
                },
                {
                  category: "Machine Learning",
                  tools: ["Scikit-learn · Joblib"],
                },
                {
                  category: "AI & GenAI",
                  tools: ["Gemini · ChromaDB"],
                },
                {
                  category: "Applications",
                  tools: ["Streamlit"],
                },
                {
                  category: "Development",
                  tools: ["Git · GitHub · VS Code"],
                },
              ].map((item) => (
                <StaggerItem key={item.category}>
                  <div className="group relative border-t border-border px-4 py-5 transition-colors duration-200 last:border-b min-[560px]:grid min-[560px]:min-h-18 min-[560px]:grid-cols-[160px_1fr] min-[560px]:items-center min-[560px]:gap-6 min-[560px]:px-5 min-[560px]:hover:border-primary/40 lg:grid-cols-[180px_1fr] lg:gap-8">
                    {/* Desktop / Tablet hover accent */}
                    <span
                      className="pointer-events-none absolute inset-y-0 left-0 hidden w-px origin-top bg-primary transition-transform duration-300 ease-out min-[560px]:block min-[560px]:scale-y-0 min-[560px]:group-hover:scale-y-100"
                      aria-hidden="true"
                    />

                    <h3 className="text-sm font-semibold tracking-tight text-primary">
                      {item.category}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 min-[560px]:mt-0">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="font-mono text-xs text-muted-foreground transition-colors duration-200 min-[560px]:group-hover:text-primary"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Container>
        </Section>

        {/* Section Divider */}
        <SectionDivider />

        {/* Selected Work */}
        <Section id="selected-work">
          <Container>
            <FadeIn>
              <div className="w-full">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Selected Work
                </p>

                <h2 className="mt-4 w-full min-w-0 max-w-5xl section-heading">
                  Projects that turn{" "}
                  <span className="text-primary">
                    ideas into working solutions
                  </span>
                </h2>

                <p className="intro-copy mt-4 w-full text-left">
                  A selection of practical projects covering predictive machine learning, NLP, and retrieval-augmented generative AI applications.
                </p>
              </div>
            </FadeIn>

            <div className="mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 justify-items-center gap-x-6 gap-y-7 min-[560px]:gap-x-7 min-[560px]:gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {selectedProjects.map((project, index) => (
                <div
                  key={project.slug}
                  className={`w-full min-w-0 max-w-[384px] ${
                    selectedProjects.length === 3 && index === 2
                      ? "md:col-span-2 md:w-1/2 lg:col-span-1 lg:w-full"
                      : ""
                  }`}
                >
                  <ProjectCard project={project} showImage={false} />
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Section Divider */}
        <SectionDivider />

        {/* Current Focus */}
        <Section id="current-focus">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-10">
              <FadeIn>
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                    Current Focus
                  </p>

                  <h2 className="mt-4 w-full min-w-0 section-heading">
                    Expanding from models to{" "}
                    <span className="text-primary">production AI systems</span>
                  </h2>

                  <p className="intro-copy mt-4 text-left">
                    I’m learning to build APIs with FastAPI and deploy AI applications on AWS. I’m also exploring model monitoring and agentic systems.
                  </p>
                </div>
              </FadeIn>

              <div className="mx-auto w-fit max-w-full px-4">
                <StaggerContainer className="grid w-fit max-w-full grid-cols-1 min-[560px]:grid-cols-2 min-[560px]:gap-x-10">
                  {[
                    "Production ML",
                    "AI Applications",
                    "API Development",
                    "Cloud Deployment",
                    "Agentic AI",
                    "MLOps Workflows",
                  ].map((focus, index) => (
                    <StaggerItem key={focus}>
                      <div className="group flex w-full items-center justify-start gap-4 border-t-2 border-border/80 px-4 py-5 transition-colors duration-200 hover:border-primary">
                        <span className="font-mono text-xs text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0 wrap-anywhere text-sm font-medium transition-colors duration-200 group-hover:text-primary">
                          {focus}
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </Container>
        </Section>

        {/* Section Divider */}
        <SectionDivider />

        {/* CTA */}
        <ContactCard
          id="about-cta"
          label="Let's Work Together"
          heading="Have a project?"
          highlight="Let's make it real"
          description="Have a project in mind or looking for an AI/ML solution? Let's discuss the problem, explore the right approach, and see how I can help."
        />

      </main>

      <Footer />
    </>
  )
}
