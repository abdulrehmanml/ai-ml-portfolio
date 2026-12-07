export function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId)

  if (!section) return

  section.scrollIntoView({ block: "start" })
}
