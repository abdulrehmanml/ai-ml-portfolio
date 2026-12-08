import { FadeIn } from "@/components/animations/fade-in"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"

type CaseStudySectionProps = {
  id: string
  label: string
  heading: string
  accent: string
  entries: { label: string; title: string; body: string }[]
}

export function CaseStudySection({ id, label, heading, accent, entries }: CaseStudySectionProps) {
  const headingId = `${id}-heading`

  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <FadeIn>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
            {label}
          </p>
          <h2 id={headingId} className="section-heading mt-4">
            {heading} <span className="text-primary">{accent}</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="mx-auto mt-10 grid w-full max-w-2xl grid-cols-1 gap-10 min-[560px]:px-6 lg:max-w-none lg:grid-cols-2 lg:gap-16 lg:px-8">
          {entries.map((entry, index) => (
            <StaggerItem key={entry.label} className="min-w-0">
              <article className="group h-full border-t-2 border-border/80 px-4 pt-5 min-[560px]:px-5 lg:px-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                  {String(index + 1).padStart(2, "0")} — {entry.label}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-primary">{entry.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground min-[560px]:text-base lg:text-[15px]">
                  {entry.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  )
}
