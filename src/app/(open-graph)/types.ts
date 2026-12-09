type Visual =
  | { kind: "portrait" | "screenshot"; file: string }
  | { kind: "service"; slug: string; caption: string }
  | { kind: "metric"; label: string; value: string; caption: string }
  | { kind: "sequence"; label: string; steps: string[] }
  | { kind: "documents" | "churn" }

export type SharePreview = {
  image: string
  path: string
  category: string
  title: string
  lines: string[]
  description: string
  alt: string
  caption?: string
  titleSize?: number
  whatsAppAlt: string
  visual: Visual
}
