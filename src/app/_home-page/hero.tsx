"use client"

import Link from "next/link"
import type { ElementType } from "react"
import { AppWindow, ArrowRight, BrainCircuit, ClipboardCheck, Cloud, Database, Network, Server } from "lucide-react"
import { SiGit } from "@icons-pack/react-simple-icons"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { Float } from "@/components/animations/float"
import { scrollToSection } from "@/lib/scroll-to-section"
import { sendGAEvent } from "@next/third-parties/google"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"
import Image from "next/image"

type TechNodeProps = {
  label: string
  icon?: ElementType
  className?: string
  iconClassName?: string
  iconSrc?: string
}

function TechNode({
  label,
  icon: Icon,
  className,
  iconClassName,
  iconSrc,
}: TechNodeProps) {
  return (
    <div
      aria-hidden="true"
      className={`group flex w-fit max-w-full items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-2 text-xs font-medium text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-primary hover:shadow-[0_4px_18px_-8px_var(--primary)] dark:bg-card dark:hover:border-primary/70 dark:hover:bg-primary/15 dark:hover:text-primary dark:hover:shadow-[0_4px_20px_-8px_var(--primary)] ${className ?? ""}`}
    >
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt=""
          width={20}
          height={20}
          className="size-4 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        />
      ) : Icon ? (
        <Icon
          className={`size-4 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
            iconClassName ?? "text-primary"
          }`}
          aria-hidden="true"
        />
      ) : null}

      <span className="min-w-0 wrap-break-word">{label}</span>
    </div>
  )
}

type WorkflowItemProps = {
  icon: ElementType
  label: string
}

function WorkflowItem({ icon: Icon, label }: WorkflowItemProps) {
  return (
    <div className="flex min-h-11 items-center rounded-lg border border-[#D1D9E6] bg-background/45 px-2 @max-[9rem]/workflow:px-1 dark:border-[#414B5C]">
      <div className="mr-2 flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary @max-[9rem]/workflow:mr-1 @max-[9rem]/workflow:size-5">
        <Icon className="size-4" aria-hidden="true" />
      </div>

      <span className="whitespace-nowrap text-sm font-medium leading-snug text-foreground">
        {label}
      </span>

      <span
        className="ml-auto h-px w-[clamp(0px,calc(100cqi_-_9rem),1.75rem)] shrink-0 bg-[#C3CDDA] @max-[9rem]/workflow:hidden dark:bg-[#566273]"
        aria-hidden="true"
      />
    </div>
  )
}

export function Hero() {
  return (
    <Section className="relative flex min-h-0 items-center overflow-hidden pt-24 pb-14 min-[390px]:pt-26 min-[560px]:pt-28 min-[560px]:pb-16 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 lg:pt-24 lg:pb-16 xl:pt-28 xl:pb-20 2xl:pt-32 2xl:pb-24">
      <Container className="@container/hero">
        <div className="relative mx-auto grid w-full min-w-0 grid-cols-1 items-center gap-6 min-[560px]:gap-8 lg:max-w-225 @[72rem]/hero:max-w-290 @[72rem]/hero:grid-cols-[minmax(0,1fr)_36.25rem] @[72rem]/hero:gap-6 2xl:max-w-330 2xl:gap-10 min-[112.5rem]:max-w-360">
          {/* Main content */}
          <StaggerContainer className="relative z-10 w-full min-w-0 max-w-3xl lg:max-w-none">
            <StaggerItem>
              <h1 className="page-heading w-full min-w-0 text-left text-primary">
                Applied AI Developer
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="intro-copy mt-5 w-full text-left min-[560px]:mt-6">
                I build custom applications that use machine learning and generative AI to solve problems specific to your business.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-6 flex w-full max-w-full flex-wrap items-center gap-2 min-[390px]:w-fit min-[560px]:mt-8 min-[560px]:gap-3">
                <Link
                  href="#featured-work"
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSection("featured-work")
                  }}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-4 text-sm min-[560px]:px-5 font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-[0_8px_24px_-8px_var(--primary)] active:translate-y-0 active:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  View Projects
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault()
                    sendGAEvent("event", "contact_cta_click", {
                      cta_location: "hero",
                    })

                    scrollToSection("contact")
                  }}
                  className="inline-flex h-11 items-center justify-center rounded-[10px] border border-primary/35 bg-card px-4 text-sm min-[560px]:px-5 font-medium text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/65 hover:bg-primary/5 hover:shadow-[0_4px_18px_-10px_var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Contact Me
                </Link>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Applied AI workflow */}
          <div className="relative mx-auto grid w-full max-w-76 items-center justify-items-center @[72rem]/hero:min-h-97.5 @[72rem]/hero:max-w-full @[72rem]/hero:grid-cols-[fit-content(7.5rem)_minmax(0,1fr)_fit-content(7.5rem)] @[72rem]/hero:grid-rows-3 @[72rem]/hero:gap-x-2 @[72rem]/hero:py-2 @[72rem]/hero:scale-[0.9] @[77rem]/hero:scale-100">
            {/* Ambient glow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-[28%] hidden rounded-full bg-primary/2 blur-2xl @[72rem]/hero:block" />

            {/* Central engineering panel */}
            <div className="@container/panel relative w-full max-w-72 min-w-0 rounded-2xl border border-border bg-card p-[min(1.25rem,8%)] shadow-[0_12px_32px_-20px_var(--primary)] @[72rem]/hero:col-start-2 @[72rem]/hero:row-start-1 @[72rem]/hero:row-span-3">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-center gap-3 @max-[10rem]/panel:flex-col">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BrainCircuit className="size-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 text-left @max-[10rem]/panel:w-min">
                  <p className="text-base font-semibold leading-tight tracking-tight text-foreground min-[560px]:text-lg">
                    Applied AI Workflow
                  </p>

                  <p className="mt-1 font-mono text-[0.625rem] font-medium leading-snug tracking-[0.12em] text-muted-foreground min-[390px]:text-[0.6875rem] min-[390px]:tracking-[0.14em] @[72rem]/hero:text-[0.8125rem] @[72rem]/hero:tracking-[0.17em]">
                    END-TO-END WORKFLOW
                  </p>
                </div>
              </div>

              {/* Vertical workflow */}
              <div className="@container/workflow mx-auto mt-4 w-full max-w-44 space-y-1">
                <WorkflowItem icon={Database} label="Data" />

                <WorkflowItem icon={Network} label="Model" />

                <WorkflowItem icon={ClipboardCheck} label="Evaluate" />

                <WorkflowItem icon={AppWindow} label="Application" />
              </div>
            </div>

            {/* Python — X only */}
            <Float
              className="hidden min-w-0 max-w-full @[72rem]/hero:col-start-1 @[72rem]/hero:row-start-1 @[72rem]/hero:block"
              delay={0.2}
              x={[0, 6, -5, 4, 0]}
              y={[0, 0, 0, 0, 0]}
            >
              <TechNode label="Python" iconSrc="/icons/python.svg" />
            </Float>

            {/* Scikit-learn — Y only */}
            <Float
              className="hidden min-w-0 max-w-full @[72rem]/hero:col-start-3 @[72rem]/hero:row-start-1 @[72rem]/hero:block"
              delay={0.9}
              x={[0, 0, 0, 0, 0]}
              y={[0, -5, 6, -4, 0]}
            >
              <TechNode
                label="Scikit-learn"
                iconSrc="/icons/scikit-learn.png"
              />
            </Float>

            {/* RAG — 2D */}
            <Float
              className="hidden min-w-0 max-w-full @[72rem]/hero:col-start-1 @[72rem]/hero:row-start-2 @[72rem]/hero:block"
              delay={1.2}
              x={[0, 5, -4, 3, 0]}
              y={[0, -5, 6, -4, 0]}
            >
              <TechNode
                label="RAG"
                icon={Database}
                iconClassName="text-primary"
              />
            </Float>

            {/* API — X only */}
            <Float
              className="hidden min-w-0 max-w-full @[72rem]/hero:col-start-3 @[72rem]/hero:row-start-2 @[72rem]/hero:block"
              delay={1.7}
              x={[0, -5, 6, -4, 0]}
              y={[0, 0, 0, 0, 0]}
            >
              <TechNode
                label="API"
                icon={Server}
                iconClassName="text-primary"
              />
            </Float>

            {/* Git — 2D */}
            <Float
              className="hidden min-w-0 max-w-full @[72rem]/hero:col-start-1 @[72rem]/hero:row-start-3 @[72rem]/hero:block"
              delay={0.6}
              x={[0, -5, 6, -4, 0]}
              y={[0, 5, -6, 4, 0]}
            >
              <TechNode
                label="Git"
                icon={SiGit}
                iconClassName="text-[#F05032]"
              />
            </Float>

            {/* Cloud — Y only */}
            <Float
              className="hidden min-w-0 max-w-full @[72rem]/hero:col-start-3 @[72rem]/hero:row-start-3 @[72rem]/hero:block"
              delay={1.5}
              x={[0, 0, 0, 0, 0]}
              y={[0, 5, -6, 4, 0]}
            >
              <TechNode
                label="Cloud"
                icon={Cloud}
                iconClassName="text-primary"
              />
            </Float>
          </div>
        </div>
      </Container>
    </Section>
  )
}
