"use client"

import dynamic from "next/dynamic"
import { useTheme } from "next-themes"

const CrystalizedBall = dynamic(() => import("@/components/CrystalizedBall"), {
  ssr: false,
})

export function CtaCrystalBall() {
  const { resolvedTheme } = useTheme()

  return (
    <CrystalizedBall
      preset="abyss"
      theme={resolvedTheme === "light" ? "light" : "dark"}
      size={0.8}
      particleCount={14000}
      hoverStrength={0.8}
    />
  )
}
