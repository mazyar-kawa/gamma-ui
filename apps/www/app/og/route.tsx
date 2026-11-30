import { ImageResponse } from "next/og"

import { Icons } from "@/components/icons"

async function loadAssets(): Promise<
  { name: string; data: Buffer; weight: 400 | 600; style: "normal" }[]
> {
  const [
    { base64Font: normal },
    { base64Font: mono },
    { base64Font: semibold },
  ] = await Promise.all([
    import("./geist-regular-otf.json").then((mod) => mod.default || mod),
    import("./geistmono-regular-otf.json").then((mod) => mod.default || mod),
    import("./geist-semibold-otf.json").then((mod) => mod.default || mod),
  ])

  return [
    {
      name: "Geist",
      data: Buffer.from(normal, "base64"),
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Geist Mono",
      data: Buffer.from(mono, "base64"),
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Geist",
      data: Buffer.from(semibold, "base64"),
      weight: 600 as const,
      style: "normal" as const,
    },
  ]
}

function resolveTitleSize(title: string, isDocs: boolean) {
  if (title.length > 40) return tokens.titleSizeLong
  if (isDocs) return tokens.titleSizeDocs
  return tokens.titleSizeDefault
}

function clampDescription(description: string) {
  if (description.length <= tokens.descriptionMaxChars) return description
  return `${description.slice(0, tokens.descriptionMaxChars - 1).trimEnd()}…`
}

function Watermark() {
  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        right: -150,
        display: "flex",
        opacity: 0.04,
      }}
    >
      <Icons.logo width={520} height={520} />
    </div>
  )
}

function Frame() {
  return (
    <div
      style={{
        position: "absolute",
        top: tokens.frame,
        right: tokens.frame,
        bottom: tokens.frame,
        left: tokens.frame,
        display: "flex",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: tokens.line,
      }}
    />
  )
}

function CornerMarks() {
  const offset = tokens.frame - tokens.mark / 2
  const corners = [
    { top: offset, left: offset },
    { top: offset, right: offset },
    { bottom: offset, left: offset },
    { bottom: offset, right: offset },
  ]

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        display: "flex",
      }}
    >
      {corners.map((corner) => (
        <div
          key={`${corner.top ?? "b"}-${corner.left ?? "r"}`}
          style={{
            position: "absolute",
            width: tokens.mark,
            height: tokens.mark,
            display: "flex",
            ...corner,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: tokens.mark / 2,
              width: 1,
              height: tokens.mark,
              display: "flex",
              background: tokens.markColor,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: tokens.mark / 2,
              left: 0,
              width: tokens.mark,
              height: 1,
              display: "flex",
              background: tokens.markColor,
            }}
          />
        </div>
      ))}
    </div>
  )
}

function Header({ isDocs }: { isDocs: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Icons.logo width={44} height={44} />
        <div
          style={{
            display: "flex",
            marginLeft: 14,
            color: tokens.white,
            fontFamily: "Geist",
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          Gamma UI
        </div>
      </div>
      <div
        style={{
          display: "flex",
          color: tokens.muted,
          fontFamily: "Geist Mono",
          fontSize: 18,
        }}
      >
        {isDocs ? "/docs" : "gammaui.com"}
      </div>
    </div>
  )
}

function Footer() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        marginTop: 36,
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          height: 1,
          background: tokens.rule,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          marginTop: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            color: tokens.muted,
            fontFamily: "Geist Mono",
            fontSize: 16,
          }}
        >
          React · Tailwind CSS · Motion
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 8,
              height: 8,
              borderRadius: 8,
              background: tokens.white,
              marginRight: 10,
            }}
          />
          <div
            style={{
              display: "flex",
              color: tokens.muted,
              fontFamily: "Geist Mono",
              fontSize: 16,
            }}
          >
            Open source
          </div>
        </div>
      </div>
    </div>
  )
}

interface HeroProps {
  title: string
  description: string
  isDocs: boolean
}

function Hero({ title, description, isDocs }: HeroProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          marginBottom: 22,
          color: tokens.eyebrow,
          fontFamily: "Geist Mono",
          fontSize: 16,
          letterSpacing: "0.14em",
        }}
      >
        {isDocs ? "DOCUMENTATION" : "COMPONENTS  /  TEMPLATES"}
      </div>
      <div
        style={{
          display: "flex",
          maxWidth: 860,
          fontFamily: "Geist",
          fontSize: resolveTitleSize(title, isDocs),
          fontWeight: 600,
          lineHeight: 1,
          letterSpacing: "-0.045em",
          backgroundImage: "linear-gradient(to bottom, #FFFFFF, #A3A3A3)",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {title}
      </div>
      {description ? (
        <div
          style={{
            display: "flex",
            maxWidth: 760,
            marginTop: 24,
            color: tokens.description,
            fontFamily: "Geist",
            fontSize: 28,
            fontWeight: 400,
            lineHeight: 1.4,
          }}
        >
          {clampDescription(description)}
        </div>
      ) : null}
      <Footer />
    </div>
  )
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const titleParam = searchParams.get("title")
  const descriptionParam = searchParams.get("description")
  const isDocs = Boolean(titleParam || descriptionParam)
  const title = titleParam || tokens.defaultTitle
  const description = isDocs
    ? (descriptionParam ?? "")
    : tokens.defaultDescription

  const fonts = await loadAssets()

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        background: tokens.canvas,
        fontFamily: "Geist",
        color: tokens.white,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 920,
          height: 680,
          display: "flex",
          background:
            "radial-gradient(circle at 0% 0%, rgba(255,255,255,0.06) 0%, transparent 55%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          display: "flex",
          opacity: 0.035,
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          display: "flex",
          background:
            "linear-gradient(to bottom right, transparent 30%, #0A0A0A 85%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          display: "flex",
          background:
            "radial-gradient(circle at 50% 40%, transparent 42%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      <Watermark />
      <Frame />
      <CornerMarks />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "88px 96px 72px",
        }}
      >
        <Header isDocs={isDocs} />
        <Hero title={title} description={description} isDocs={isDocs} />
      </div>
    </div>,
    {
      width: tokens.width,
      height: tokens.height,
      fonts,
    }
  )
}

const tokens = {
  width: 1200,
  height: 630,
  frame: 48,
  mark: 16,
  canvas: "#0A0A0A",
  white: "#FFFFFF",
  line: "rgba(255,255,255,0.08)",
  rule: "rgba(255,255,255,0.12)",
  markColor: "rgba(255,255,255,0.55)",
  muted: "rgba(255,255,255,0.45)",
  eyebrow: "rgba(255,255,255,0.4)",
  description: "rgba(255,255,255,0.55)",
  titleSizeDefault: 84,
  titleSizeDocs: 68,
  titleSizeLong: 60,
  descriptionMaxChars: 100,
  defaultTitle: "Beautiful components, ready to ship.",
  defaultDescription:
    "Copy-paste React + Tailwind CSS components and templates for modern landing pages.",
}
