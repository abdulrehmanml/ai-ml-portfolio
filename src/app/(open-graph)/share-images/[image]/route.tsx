/* eslint-disable @next/next/no-img-element -- ImageResponse renders these elements into a PNG. */
import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import { shareImageSize, sharePreviews } from "../../previews"

export const dynamic = "force-static"

export function generateStaticParams() {
  return sharePreviews.map(({ image }) => ({ image }))
}

const blue = "#1e40af"
const ink = "#111318"
const muted = "#555d6a"

function DocumentIllustration() {
  return (
    <div style={{ display: "flex", position: "relative", width: 374, height: 364, alignItems: "center", justifyContent: "center", background: "#eef2ff", borderRadius: 24 }}>
      <div style={{ position: "absolute", top: 53, left: 100, width: 184, height: 246, border: "2px solid #bcc9ee", borderRadius: 12, transform: "rotate(9deg)", background: "#e1e8fa" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, width: 184, height: 246, padding: 23, background: "white", border: "2px solid #adbde7", borderRadius: 12 }}>
        {[74, 110, 136, 123, 136, 84].map((width, i) => (
          <div key={i} style={{ width, height: i === 0 ? 12 : 7, marginBottom: i === 0 ? 16 : 0, background: i === 0 || i === 3 || i === 4 ? blue : "#c5cfe5", borderRadius: 3 }} />
        ))}
      </div>
      <div style={{ display: "flex", position: "absolute", top: 196, left: 230, padding: 16, background: blue, color: "white", border: "5px solid #eef2ff", borderRadius: 20 }}>
        {/* Lucide Sparkles, drawn as SVG primitives for the image renderer. */}
        <svg width="47" height="47" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
          <path d="M20 2v4m2-2h-4" />
          <circle cx="4" cy="20" r="2" />
        </svg>
      </div>
    </div>
  )
}

function ChurnResult() {
  return (
    <div style={{ width: 374, height: 364, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", background: blue, color: "white", borderRadius: 24 }}>
      <span style={{ fontSize: 18, letterSpacing: 2, color: "#dce6ff" }}>HELD-OUT TEST SET</span>
      <div style={{ display: "flex", alignItems: "baseline", marginTop: 16 }}>
        <span style={{ fontSize: 94, fontWeight: 700, letterSpacing: -6 }}>210</span>
        <span style={{ marginLeft: 13, fontSize: 33 }}>of 281</span>
      </div>
      <div style={{ display: "flex", height: 8, marginTop: 12, background: "#536ec5", borderRadius: 4 }}>
        <div style={{ width: `${(210 / 281) * 100}%`, height: 8, borderRadius: 4, background: "white" }} />
      </div>
      <span style={{ marginTop: 21, fontSize: 25, lineHeight: 1.3 }}>customers who left were flagged by the model</span>
    </div>
  )
}

function dataUrl(bytes: Buffer, mime: string) {
  return `data:${mime};base64,${bytes.toString("base64")}`
}

async function renderVisual(visual: (typeof sharePreviews)[number]["visual"]) {
  switch (visual.kind) {
    case "documents":
      return <DocumentIllustration />
    case "churn":
      return <ChurnResult />
    case "portrait":
    case "screenshot": {
      const bytes = await readFile(path.join(process.cwd(), "public/images", visual.file))
      const src = dataUrl(bytes, "image/png")
      if (visual.kind === "portrait") {
        return <img src={src} alt="" width={374} height={364} style={{ borderRadius: 24, objectFit: "cover", objectPosition: "center top" }} />
      }
      return (
        <div style={{ width: 374, height: 364, display: "flex", flexDirection: "column", justifyContent: "center", padding: 20, gap: 18, background: "#eef2ff", borderRadius: 24 }}>
          <img src={src} alt="" width={334} height={210} style={{ objectFit: "contain", borderRadius: 10 }} />
          <span style={{ color: blue, fontSize: 25 }}>AgroFarm AI</span>
        </div>
      )
    }
    case "service": {
      const bytes = await readFile(path.join(process.cwd(), "public/images/services", `${visual.slug}.svg`))
      const icon = dataUrl(bytes, "image/svg+xml")
      return (
        <div style={{ width: 374, height: 364, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, color: blue, background: "#eef2ff", borderRadius: 24 }}>
          <div style={{ display: "flex", padding: 28, borderRadius: 24, background: "white", border: "2px solid #c5cfe5" }}>
            <img src={icon} width={108} height={108} alt="" />
          </div>
          <span style={{ fontSize: 26 }}>{visual.caption}</span>
        </div>
      )
    }
    case "metric":
      return (
        <div style={{ width: 374, height: 364, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", color: "white", background: blue, borderRadius: 24 }}>
          <span style={{ fontSize: 17, letterSpacing: 1.5, color: "#dce6ff" }}>{visual.label}</span>
          <span style={{ marginTop: 24, fontSize: 84, fontWeight: 700, letterSpacing: -4 }}>{visual.value}</span>
          <span style={{ marginTop: 12, paddingTop: 18, borderTop: "2px solid #7087d1", fontSize: 27, lineHeight: 1.3 }}>{visual.caption}</span>
        </div>
      )
    case "sequence":
      return (
        <div style={{ width: 374, height: 364, padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", color: blue, background: "#eef2ff", borderRadius: 24 }}>
          <span style={{ marginBottom: 20, fontSize: 17, letterSpacing: 2 }}>{visual.label}</span>
          {visual.steps.map((step, index) => (
            <div key={step} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              {index > 0 && <div style={{ width: 3, height: 16, background: "#adbde7" }} />}
              <div style={{ width: "100%", display: "flex", justifyContent: "center", padding: 14, fontSize: 26, background: "white", border: "2px solid #c5cfe5", borderRadius: 12 }}>{step}</div>
            </div>
          ))}
        </div>
      )
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params
  const preview = sharePreviews.find((item) => item.image === image)
  if (!preview) return new Response(null, { status: 404 })

  const isHome = preview.path === "/"
  const visual = await renderVisual(preview.visual)
  const mark = dataUrl(await readFile(path.join(process.cwd(), "src/app/icon.svg")), "image/svg+xml")

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fafafa", color: ink, padding: "48px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", paddingBottom: 26, borderBottom: "2px solid #e5e7eb" }}>
          <img src={mark} alt="" width={50} height={50} />
          <span style={{ marginLeft: 16, fontSize: 24 }}>{isHome ? "abdulrehmanmughal.me" : "Abdul Rehman"}</span>
          <span style={{ marginLeft: "auto", color: blue, fontSize: 19, letterSpacing: 2.5 }}>{preview.category.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 648 }}>
            <div style={{ display: "flex", flexDirection: "column", color: blue, fontSize: preview.titleSize ?? 76, lineHeight: 1.12, fontWeight: 700, letterSpacing: -3 }}>
              {preview.lines.map((line, index) => (
                <span key={line} style={isHome && index === 1 ? { fontSize: 56, letterSpacing: -2.5 } : undefined}>{line}</span>
              ))}
            </div>
            <span style={{ maxWidth: 579, marginTop: 29, fontSize: 27, lineHeight: 1.35, color: muted }}>
              {preview.caption ?? preview.description}
            </span>
          </div>
          {visual}
        </div>
      </div>
    ),
    shareImageSize,
  )
}
