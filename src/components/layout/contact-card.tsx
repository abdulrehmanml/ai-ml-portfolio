import { ArrowRight } from "lucide-react"
import { ContactCtaLink } from "@/components/analytics/cta-link-projects-services"
import { FadeIn } from "@/components/animations/fade-in"
import { Container } from "./container"
import { Section } from "./section"

type ContactCardProps = {
  id: string
  heading: string
  href?: string
  ctaLocation?: string
}

export function ContactCard({
  id,
  heading,
  href = "/#contact",
  ctaLocation,
}: ContactCardProps) {
  return (
    <Section id={id}>
      <Container>
        <FadeIn>
          <div className="project-card-shadow mx-auto w-[calc(100%_-_1rem)] max-w-188 rounded-2xl border border-border bg-card p-6 sm:w-full md:py-8 2xl:max-w-204">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
              Have a project?
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-6 sm:mt-4">
              <h2
                data-heading-color=""
                className="section-heading min-w-0 flex-[1_1_min(100%,13ch)] text-black md:text-4xl xl:text-[2.375rem] 2xl:text-[2.625rem] dark:text-white"
              >
                {heading}
              </h2>

              <ContactCtaLink
                href={href}
                ctaLocation={ctaLocation}
                className="group inline-flex min-h-11 max-w-full shrink-0 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-[0_8px_24px_-8px_var(--primary)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Get in touch
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ContactCtaLink>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
