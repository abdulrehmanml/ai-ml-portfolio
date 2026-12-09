import { readFile } from "node:fs/promises"
import path from "node:path"

import { sharePreviews, whatsAppImageName } from "../../../previews"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return sharePreviews.map((preview) => ({ image: whatsAppImageName(preview.image) }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params
  const preview = sharePreviews.find((item) => whatsAppImageName(item.image) === image)
  if (!preview) return new Response(null, { status: 404 })

  const bytes = await readFile(
    path.join(process.cwd(), "src/app/(open-graph)/images/social/_assets", preview.image),
  )
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": "image/png" } })
}
