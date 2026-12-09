import { aboutPreview } from "./about/preview"
import { homepagePreview } from "./homepage/preview"
import { projectPreviews } from "./projects/previews"
import { servicePreviews } from "./services/previews"

export const shareImageSize = { width: 1200, height: 630 }
export const whatsAppImageSize = { width: 600, height: 600 }

export function whatsAppImageName(image: string) {
  return image.replace(/\.png$/, "-whatsapp.png")
}

export const sharePreviews = [homepagePreview, aboutPreview, ...projectPreviews, ...servicePreviews]
