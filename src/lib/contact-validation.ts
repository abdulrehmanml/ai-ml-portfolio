export const contactLimits = { name: 100, email: 254, topic: 120, message: 2000 } as const
export type ContactField = keyof typeof contactLimits
export type ContactErrors = Partial<Record<ContactField, string>>

const labels = { name: "Name", email: "Email", topic: "Inquiry topic", message: "Message" }
const requiredMessages: Partial<Record<ContactField, string>> = {
  name: "Enter your name.",
  email: "Enter your email address.",
  message: "Enter a message about your project.",
}
// Match email-input syntax and require a dotted domain, as the contact API does.
const emailPattern =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i
export const contactFields = ["name", "email", "topic", "message"] as const

export function contactFieldError(field: ContactField, value: string) {
  const text = value.trim()
  const limit = contactLimits[field]

  if (!text) return requiredMessages[field]
  if (text.length > limit) {
    return `${labels[field]} must be ${limit.toLocaleString("en-US")} characters or fewer.`
  }
  if (field === "email" && !emailPattern.test(text)) {
    return "Enter a valid email address, such as name@example.com."
  }
}

export function validateContact(
  values: Record<ContactField, string>,
): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of contactFields) {
    const error = contactFieldError(field, values[field])
    if (error) errors[field] = error
  }
  return errors
}
