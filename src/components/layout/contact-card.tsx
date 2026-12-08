import { ArrowRight } from "lucide-react"
import { ContactCtaLink } from "@/components/analytics/cta-link-projects-services"
import { FadeIn } from "@/components/animations/fade-in"
import { Container } from "./container"
import { Section } from "./section"

type ContactCardProps = {
  id: string
  label: string
  heading: string
  highlight: string
  description: string
  href?: string
  ctaLocation?: string
}

export function ContactCard({
  id,
  label,
  heading,
  highlight,
  description,
  href = "/#contact",
  ctaLocation,
}: ContactCardProps) {
  return (
    <Section id={id}>
      <Container>
        <FadeIn>
          <div className="project-card-shadow mx-auto flex w-full max-w-4xl flex-wrap items-center gap-6 rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="min-w-0 flex-[1_1_32rem]">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                {label}
              </p>

              <h2 className="mt-4 w-full min-w-0 wrap-break-word section-heading">
                {heading}{" "}
                <span className="text-primary">{highlight}</span>
              </h2>

              <p className="intro-copy mt-4 w-full max-w-2xl text-left">
                {description}
              </p>
            </div>

            <ContactCtaLink
              href={href}
              ctaLocation={ctaLocation}
              className="group inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-[0_8px_24px_-8px_var(--primary)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Get in touch
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </ContactCtaLink>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
