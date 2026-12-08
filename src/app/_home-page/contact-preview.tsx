"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useState, useSyncExternalStore, type FormEvent } from "react"
import { ArrowUpRight, Mail, Send } from "lucide-react"
import { SiGithub } from "@icons-pack/react-simple-icons"
import { cn } from "@/lib/utils"
import type { Service } from "@/data/services"
import {
  contactFieldError,
  contactFields,
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact-validation"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { FadeIn } from "@/components/animations/fade-in"
import { SlideUp } from "@/components/animations/slide-up"
import { sendGAEvent } from "@next/third-parties/google"

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.7V20h3.24V8.5ZM5.32 3A1.9 1.9 0 1 0 5.3 6.8 1.9 1.9 0 0 0 5.32 3ZM20.3 13.41c0-3.46-1.85-5.07-4.32-5.07-2 0-2.9 1.1-3.4 1.88V8.5H9.35V20h3.23v-5.68c0-1.5.28-2.95 2.14-2.95 1.83 0 1.85 1.72 1.85 3.04V20h3.23l.01-6.59Z" />
    </svg>
  )
}

const contactEmail = "hello.arehmanmughal@gmail.com"
const contactEmailHref = `mailto:${contactEmail}`

const contactLinks = [
  {
    label: "Email",
    value: "Email",
    href: contactEmailHref,
    icon: Mail,
    iconClassName: "text-foreground",
  },
  {
    label: "LinkedIn",
    value: "LinkedIn",
    href: "https://www.linkedin.com/in/abdul-rehmanmughal",
    icon: LinkedinIcon,
    iconClassName: "text-[#0A66C2]",
  },
  {
    label: "GitHub",
    value: "GitHub",
    href: "https://github.com/abdulrehmanml",
    icon: SiGithub,
    iconClassName: "text-[#181717] dark:text-white",
  },
]

function FieldError({
  field,
  errors,
}: {
  field: ContactField
  errors: ContactErrors
}) {
  if (!errors[field]) return null
  return (
    <p id={`${field}-error`} className="text-sm text-destructive" role="alert">
      {errors[field]}
    </p>
  )
}

const subscribeToHydration = () => () => {}

type ServiceTopic = Pick<Service, "slug" | "title">

type TopicFieldProps = {
  isSubmitting: boolean
  errors: ContactErrors
  onEdit?: (value: string) => void
}

function PrefilledTopicField({ serviceTopics, ...props }: TopicFieldProps & { serviceTopics: ServiceTopic[] }) {
  const slug = useSearchParams().get("service")
  const service = serviceTopics.find((item) => item.slug === slug)
  return <InquiryTopicField {...props} service={service} />
}

function InquiryTopicField({ service, isSubmitting, errors, onEdit }: TopicFieldProps & { service?: ServiceTopic }) {
  return (
    <div className="grid w-full min-w-0 gap-2">
      <label htmlFor="topic" className="text-sm font-medium text-foreground">
        Inquiry topic <span className="text-muted-foreground">(optional)</span>
      </label>
      <input
        key={service?.slug ?? ""}
        id="topic"
        name="topic"
        autoComplete="off"
        type="text"
        placeholder="e.g., Build an AI support assistant"
        defaultValue={service?.title ?? ""}
        maxLength={contactLimits.topic}
        readOnly={isSubmitting}
        onChange={(event) => onEdit?.(event.currentTarget.value)}
        aria-invalid={Boolean(errors.topic)}
        aria-describedby={errors.topic ? "topic-error" : undefined}
        className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
      />
      <FieldError field="topic" errors={errors} />
    </div>
  )
}

export function ContactPreview({ serviceTopics }: { serviceTopics: ServiceTopic[] }) {
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"success" | "delivery-error" | null>(null)
  const [errors, setErrors] = useState<ContactErrors>({})

  const handleEdit = (field: ContactField, value: string) => {
    if (status === "success") setStatus(null)
    if (errors[field] || value.trim().length > contactLimits[field]) {
      const error = contactFieldError(field, value)
      setErrors((current) => ({ ...current, [field]: error }))
    }
  }

  const showErrors = (form: HTMLFormElement, nextErrors: ContactErrors) => {
    setErrors(nextErrors)
    const firstField = contactFields.find((field) => nextErrors[field])
    if (!firstField) return false

    const input = form.elements.namedItem(firstField)
    if (input instanceof HTMLElement) input.focus()
    return true
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!hydrated || isSubmitting) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      topic: String(formData.get("topic") ?? ""),
      message: String(formData.get("message") ?? ""),
    }

    setStatus(null)
    if (showErrors(form, validateContact(values))) return
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          website: formData.get("website"),
        }),
      })

      const result = await response.json()

      if (
        response.status === 400 &&
        result.errors &&
        showErrors(form, result.errors)
      ) {
        return
      }
      if (!response.ok || !result.ok) {
        setStatus("delivery-error")
        return
      }

      sendGAEvent("event", "contact_form_submit", {
        form_name: "portfolio_contact",
      })

      form.reset()

      setStatus("success")
    } catch {
      setStatus("delivery-error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Section
      id="contact"
      className="pt-14 pb-14 min-[390px]:pt-16 min-[390px]:pb-16 min-[560px]:pt-18 min-[560px]:pb-18 sm:pt-18 sm:pb-18 md:pt-20 md:pb-20 lg:pt-16 lg:pb-16 xl:pt-20 xl:pb-20 2xl:pt-24 2xl:pb-24"
    >
      <Container>
        <div className="mx-auto grid w-full min-w-0 max-w-360 grid-cols-1 gap-8 min-[560px]:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-12 xl:gap-16 2xl:gap-20 *:min-w-0">
          <FadeIn>
            {/* Contact introduction */}
            <div className="min-w-0">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-primary min-[560px]:mb-5 min-[560px]:text-sm min-[560px]:tracking-[0.16em]">
                Contact
              </p>
        
              <h2 className="section-heading w-full min-w-0">
                What would you like to{" "}
                <span className="text-primary">predict or automate?</span>
              </h2>
        
              <p className="intro-copy mt-3 min-[560px]:mt-4 w-full min-w-0 text-left">
                Share a little about the problem you have in mind. We can work through the details together.
              </p>
        
              <div className="mt-6 flex min-w-0 flex-col gap-1 pl-3 min-[560px]:mt-7 min-[560px]:pl-4 lg:pl-6 2xl:pl-8">
                {contactLinks.map(
                  ({ label, value, href, icon: Icon, iconClassName }) => (
                    <Link
                      key={label}
                      href={href}
                      onClick={() => {
                        if (href.startsWith("mailto:")) {
                          sendGAEvent("event", "contact_email_click", {
                            link_location: "contact_section",
                          })
                        }
                      }}
                      className="group flex w-fit max-w-full min-w-0 items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-200 min-[560px]:gap-3 min-[560px]:text-[15px] hover:bg-primary/5 hover:text-primary"
                    >
                      <span className="inline-flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:bg-primary/5">
                        <Icon
                          className={cn("size-4", iconClassName)}
                          aria-hidden="true"
                        />
                      </span>
                    
                      <span className="min-w-0 wrap-anywhere">
                        {value}
                      </span>
                    
                      <ArrowUpRight
                        className="size-4 opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  ),
                )}
              </div>
            </div>
          </FadeIn>
              
          {/* Contact form */}
          <SlideUp>
            <div className="mx-auto w-full min-w-0 max-w-md rounded-xl border border-border/70 bg-card/40 p-4 min-[390px]:p-5 min-[560px]:p-6 lg:mx-0 xl:max-w-xl 2xl:max-w-2xl">
              <form method="post" onSubmit={handleSubmit} noValidate>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
              
                <div className="grid gap-5">
                  <div className="grid items-start gap-2 sm:grid-cols-2 sm:gap-4">
                    <div className="grid w-full min-w-0 gap-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-foreground"
                      >
                        Name
                      </label>
              
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        type="text"
                        placeholder="Your name"
                        required
                        readOnly={isSubmitting}
                        onChange={(event) => handleEdit("name", event.currentTarget.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
                      />
                      <FieldError field="name" errors={errors} />
                    </div>
              
                    <div className="grid w-full min-w-0 gap-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
              
                      <input
                        id="email"
                        name="email"
                        autoComplete="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        readOnly={isSubmitting}
                        onChange={(event) => handleEdit("email", event.currentTarget.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
                      />
                      <FieldError field="email" errors={errors} />
                    </div>
                  </div>
              
                  <Suspense fallback={<InquiryTopicField isSubmitting={false} errors={{}} />}>
                    <PrefilledTopicField
                      serviceTopics={serviceTopics}
                      isSubmitting={isSubmitting}
                      errors={errors}
                      onEdit={(value) => handleEdit("topic", value)}
                    />
                  </Suspense>

                  <div className="grid w-full min-w-0 gap-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
              
                    <textarea
                      id="message"
                      name="message"
                      autoComplete="off"
                      rows={5}
                      placeholder="Tell me about the project..."
                      required
                      readOnly={isSubmitting}
                      onChange={(event) => handleEdit("message", event.currentTarget.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-limit message-error" : "message-limit"}
                      className="w-full resize-none rounded-lg border border-border bg-background px-3 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
                    />
                    <p id="message-limit" className="text-xs text-muted-foreground">
                      Up to {contactLimits.message.toLocaleString("en-US")} characters.
                    </p>
                    <FieldError field="message" errors={errors} />
                  </div>
              
                  <div>
                    <button
                      type="submit"
                      disabled={!hydrated || isSubmitting}
                      className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-[10px] bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/80 hover:shadow-[0_8px_24px_-8px_var(--primary)] active:translate-y-0 active:bg-primary/80 min-[560px]:px-5 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      <Send className="size-4" aria-hidden="true" />
                    </button>
                    {!hydrated && (
                      <p className="mt-4 text-sm leading-6">
                        To send without JavaScript, email your project details to{" "}
                        <a className="wrap-anywhere font-medium text-primary underline" href={contactEmailHref}>
                          {contactEmail}
                        </a>.
                      </p>
                    )}
                    <div role="status" aria-atomic="true" className="text-sm">
                      {status === "success" && (
                        <p className="mt-4 text-green-700 dark:text-green-400">
                          Your message has been sent.
                        </p>
                      )}
                      {status === "delivery-error" && (
                        <p className="mt-4 text-destructive">
                          Your message couldn’t be sent. Try again or{" "}
                          <a href={contactEmailHref} className="font-medium underline">
                            email me directly
                          </a>.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </SlideUp>
        </div>
      </Container>
    </Section>
  )
}
