import Link from "next/link"
import { Container } from "@/components/layout/container"

export function Footer() {
  return (
    <footer className="border-t border-border/70">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 py-6">
          <div className="flex min-w-0 flex-col items-start gap-1">
            <Link
              href="/"
              className="rounded-sm text-base font-semibold tracking-tight transition-colors hover:text-primary"
            >
              Abdul Rehman
            </Link>

            <p className="text-sm leading-6 text-muted-foreground">
              Applied AI Developer working with predictive models, LLMs, and document assistants.
            </p>
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
