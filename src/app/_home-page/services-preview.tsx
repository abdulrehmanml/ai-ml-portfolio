import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"
import { services } from "@/data/services"

export function ServicesPreview() {
  return (
    <Section
      id="services"
      className="pt-14 pb-14 min-[390px]:pt-16 min-[390px]:pb-16 min-[560px]:pt-18 min-[560px]:pb-18 sm:pt-18 sm:pb-18 md:pt-20 md:pb-20 lg:pt-16 lg:pb-16 xl:pt-20 xl:pb-20 2xl:pt-24 2xl:pb-24"
    >
      <Container>
        <div className="grid min-w-0 grid-cols-1 gap-8 min-[560px]:gap-10 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:items-start xl:gap-14 2xl:gap-16">
          {/* Section introduction */}
          <div className="min-w-0 xl:sticky xl:top-28">
            <FadeIn>
              <div className="min-w-0">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:mb-5 min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                  Services
                </p>

                <h2 className="section-heading w-full min-w-0">
                  Machine Learning &amp;{" "}
                  <span className="text-primary">Generative AI Services</span>
                </h2>

                <p className="intro-copy mt-3 min-[560px]:mt-4 w-full text-left">
                  My machine learning work covers data preparation and prediction.
                  My generative AI work focuses on document assistants and
                  applications for specific tasks.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Service list */}
          <StaggerContainer className="mx-auto w-full min-w-0 border-t border-border px-0 min-[560px]:w-160 min-[560px]:max-w-[calc(100%-2rem)] min-[560px]:px-2 xl:mx-0 xl:w-full xl:max-w-none xl:px-0">
            {services.map(
              ({ number, slug, icon: Icon, title, shortDescription }) => (
                <StaggerItem key={slug}>
                  <Link href={`/services/${slug}`} className="@container block">
                    <div className="group grid min-w-0 grid-cols-[24px_minmax(0,1fr)_16px] items-start gap-2 border-b border-border/70 py-4 transition-all duration-200 min-[390px]:grid-cols-[28px_minmax(0,1fr)_16px] min-[390px]:gap-3 min-[560px]:grid-cols-[40px_minmax(0,1fr)_20px] min-[560px]:gap-4 min-[560px]:py-6 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/5 xl:gap-5 xl:py-5">
                      <span className="font-mono text-xs tracking-[0.12em] text-primary transition-colors duration-200">
                        {number}
                      </span>
                      <div className="flex min-w-0 items-start gap-3 @max-[14rem]:flex-col min-[560px]:gap-4">
                        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card/50 text-primary transition-all duration-200 min-[560px]:size-10 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:shadow-[0_4px_18px_-10px_var(--primary)]">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 wrap-anywhere">
                          <h3
                            data-heading-color=""
                            className="text-base font-semibold tracking-tight text-foreground transition-colors duration-200 min-[390px]:text-[17px] min-[560px]:text-lg group-hover:text-primary"
                          >
                            {title}
                          </h3>
                          <p className="mt-1.5 w-full min-w-0 text-left text-sm leading-6 text-muted-foreground transition-colors duration-200 min-[560px]:text-[15px] group-hover:text-muted-foreground">
                            {shortDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-all duration-200 min-[560px]:size-5 group-hover:translate-x-1 group-hover:text-primary" />
                    </div>
                  </Link>
                </StaggerItem>
              ),
            )}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  )
}
