import Image from "next/image"
import Link from "next/link"
import { AppWindow, ArrowRight, BarChart3, BrainCircuit, MessageSquareText } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"

const skillGroups = [
  {
    icon: BrainCircuit,
    title: "Machine Learning",
    skills: "Model training · Classification · Model evaluation",
  },
  {
    icon: MessageSquareText,
    title: "Generative AI & RAG",
    skills: "LLM integration · Document retrieval · ChromaDB",
  },
  {
    icon: BarChart3,
    title: "Data Analysis",
    skills: "Data cleaning · Exploratory analysis · Visualization",
  },
  {
    icon: AppWindow,
    title: "AI Applications",
    skills: "Streamlit apps · Prediction tools · Document assistants",
  },
]

export function AboutPreview() {
  return (
    <Section
      id="about"
      className="pt-14 pb-14 min-[390px]:pt-16 min-[390px]:pb-16 min-[560px]:pt-18 min-[560px]:pb-18 sm:pt-18 sm:pb-18 md:pt-20 md:pb-20 lg:pt-16 lg:pb-16 xl:pt-20 xl:pb-20 2xl:pt-24 2xl:pb-24"
    >
      <Container>
        <FadeIn>
          {/* Section heading */}
          <div className="w-full min-w-0">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:mb-5 min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
              About Me
            </p>

            <h2 className="section-heading w-full min-w-0">
              I&apos;m Abdul Rehman
            </h2>

            <p className="intro-copy mt-3 min-[560px]:mt-4 w-full min-w-0 text-left">
              I’m Abdul Rehman, an Applied AI Developer studying Artificial
              Intelligence. I start by understanding the problem, then build an
              application and test how it handles realistic examples.
            </p>
          </div>
        </FadeIn>
          
        {/* Profile + Technical Skills */}
        <StaggerContainer className="mt-6 grid min-w-0 grid-cols-1 gap-7 min-[560px]:mt-8 min-[560px]:gap-8 md:mx-auto md:w-fit md:grid-cols-[190px_auto] md:items-center md:gap-14 lg:mx-auto lg:w-fit lg:grid-cols-[190px_auto] lg:gap-18 xl:grid-cols-[210px_auto] xl:gap-22 2xl:gap-26">
          {/* Profile visual */}
          <StaggerItem>
            <div className="mx-auto flex w-full min-w-0 max-w-47.5 flex-col justify-center lg:mx-0 lg:justify-self-center xl:max-w-52.5">
              <div className="relative pt-1 lg:pt-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-5 hidden rounded-2xl bg-primary/10 blur-2xl lg:block"
                />
                <div className="group relative aspect-portrait overflow-hidden rounded-lg border border-border/70 bg-muted/10">
                  <Image
                    src="/images/portraits/abdul-rehman-home.png"
                    alt="Abdul Rehman"
                    fill
                    loading="eager"
                    sizes="(min-width: 1280px) 315px, 285px"
                    className="origin-top scale-150 object-cover object-top transition-transform duration-500 group-hover:scale-[1.53]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/10 via-transparent to-transparent" />
                </div>
              </div>
              <div className="mt-4 flex justify-center">
                <Link
                  href="/about"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-4 text-sm min-[560px]:px-5 font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-[0_8px_24px_-8px_var(--primary)] active:translate-y-0 active:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  More About Me
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </StaggerItem>
          {/* Technical Expertise */}
          <StaggerItem>
            <div
              className="mx-auto w-fit min-w-0 max-w-full rounded-xl border-[1.5px] border-border bg-card/40 p-2 min-[560px]:p-3 md:mx-0"
            >
              <div className="px-3 py-2.5">
                <h3 className="text-base font-semibold leading-tight tracking-tight text-primary min-[560px]:text-lg">
                  Technical Expertise
                </h3>
              </div>
              <div className="grid min-w-0 gap-y-1.5 lg:grid-cols-[fit-content(50%)_minmax(0,1fr)] lg:gap-x-3">
                {skillGroups.map(({ icon: Icon, title, skills }) => (
                  <div
                    key={title}
                    className="group grid min-w-0 grid-cols-1 gap-y-2 rounded-lg border-[1.5px] border-border/90 bg-background/60 px-3 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-primary/5 min-[390px]:px-4 lg:col-span-full lg:grid-cols-subgrid lg:items-center"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border-[1.5px] border-border/90 transition-all duration-200 group-hover:border-primary/25 group-hover:bg-primary/5"
                      >
                        <Icon className="size-4 text-primary" />
                      </span>
                      <span className="min-w-0 wrap-anywhere text-sm font-medium text-foreground transition-colors duration-200 group-hover:text-primary">
                        {title}
                      </span>
                    </div>
                    <p className="min-w-0 wrap-anywhere text-left text-sm leading-6 text-muted-foreground transition-colors duration-200">
                      {skills}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </Container>
    </Section>
  )
}
