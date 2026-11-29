"use client"

import Link from "next/link"
import { IconArrowRight, IconSparkles } from "@tabler/icons-react"
import { useTheme } from "next-themes"

import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { Button } from "@/components/ui/button"
import { SpectralTiles } from "@/components/spectral-tiles"

export default function Hero() {
  const { resolvedTheme } = useTheme()
  const isLight = resolvedTheme === "light"

  return (
    <section className="relative -mt-[3.7rem] min-h-svh overflow-hidden">
      <SpectralTiles
        className="absolute inset-0 h-full min-h-svh w-full"
        preset="spectral"
        mode={isLight ? "light" : "dark"}
        intensity={isLight ? 1.15 : 1.05}
        speed={0.9}
        thickness={0.05}
        gap={0.03}
        mouseInfluence={0.28}
        hover={{
          lift: 0.065,
          spread: 0.9,
          stiffness: 7,
          damping: 4.5,
          glow: 1.15,
        }}
      >
        <div
          aria-hidden
          className="from-background/90 via-background/10 to-background pointer-events-none absolute inset-0 bg-linear-to-b"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_45%,var(--background)_0%,transparent_70%)] opacity-60"
        />

        <div className="relative z-10 flex min-h-svh flex-col items-center justify-center px-4 pt-[5.25rem] pb-20 text-center sm:px-6 lg:px-8">
          <div className="border-foreground/10 bg-background/40 text-foreground/75 pointer-events-auto mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs shadow-sm backdrop-blur-md">
            <IconSparkles
              className="size-3.5 text-[#2f55f0] dark:text-[#9ebdff]"
              aria-hidden
            />
            <AnimatedShinyText className="text-foreground/80 dark:text-foreground/80 text-[11px] tracking-wide uppercase">
              Built for shadcn · WebGL2 tiles
            </AnimatedShinyText>
          </div>

          <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            Components that glow.
            <span className="mt-1 block bg-linear-to-r from-[#1a38e6] via-[#2f55f0] to-[#7d9bff] bg-clip-text text-transparent dark:from-[#9ebdff] dark:via-[#c7d8ff] dark:to-[#f2f7ff]">
              Ship with motion.
            </span>
          </h1>

          <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            Gamma UI is a growing library of polished, copy-paste React blocks —
            same workflow as shadcn, with cinematic backgrounds and interaction
            baked in. Move your cursor across the tiles to explore.
          </p>

          <div className="pointer-events-auto mt-9 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full px-8 shadow-lg shadow-[#1a38e6]/20"
            >
              <Link href="/components">
                Browse components
                <IconArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-foreground/15 bg-background/40 hover:bg-background/70 h-12 rounded-full px-8 backdrop-blur-sm"
            >
              <Link href="/docs/introduction">Documentation</Link>
            </Button>
          </div>

          <ul className="text-muted-foreground mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-wide uppercase">
            {HIGHLIGHTS.map((item, index) => (
              <li key={item} className="flex items-center gap-6">
                {index > 0 && (
                  <span
                    className="text-foreground/20 hidden sm:inline"
                    aria-hidden
                  >
                    ·
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden
          className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t to-transparent"
        />
      </SpectralTiles>
    </section>
  )
}

const HIGHLIGHTS = [
  "30+ registry blocks",
  "TypeScript & Tailwind",
  "Copy · paste · customize",
]
